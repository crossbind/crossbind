param([int]$AppProcessId)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes

# Inspect only the current fixture process. Invoke through the real button
# provider so the page must receive an event independently of the HWND probe.
$button = New-Object System.Windows.Automation.PropertyCondition(
    [System.Windows.Automation.AutomationElement]::NameProperty, 'Edit')
$timeout = [DateTime]::UtcNow.AddSeconds(25)
while ([DateTime]::UtcNow -lt $timeout) {
    Start-Sleep -Milliseconds 250
    $handle = (Get-Process -Id $AppProcessId).MainWindowHandle
    if ($handle -eq [IntPtr]::Zero) { continue }
    $root = [System.Windows.Automation.AutomationElement]::FromHandle($handle)
    $targets = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, $button)
    foreach ($target in $targets) {
        if ($target.Current.ProcessId -ne $AppProcessId -or $target.Current.IsOffscreen) { continue }
        if ($target.Current.ControlType -ne [System.Windows.Automation.ControlType]::Button) { continue }
        if ($target.Current.NativeWindowHandle -eq 0) { continue }
        $invoke = $target.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern)
        $invoke.Invoke()
        Write-Output 'Invoked native Edit via UI Automation'
        exit 0
    }
}
throw 'Missing native Edit button'
