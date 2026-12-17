param([int]$AppProcessId, [long]$ButtonHandle)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes

# A WebView2 subtree need not expose its Win32 siblings. Ask the standard
# HWND provider directly, and only invoke a native button from this fixture.
$target = [System.Windows.Automation.AutomationElement]::FromHandle([IntPtr]$ButtonHandle)
$state = $target.Current
Write-Output "Provider $($state.ClassName) $($state.Name) $($state.ControlType.ProgrammaticName)"
if ($state.ProcessId -ne $AppProcessId -or $state.NativeWindowHandle -ne $ButtonHandle) {
    throw 'Unexpected UI Automation target'
}
if ($state.Name -ne 'Edit' -or $state.ControlType -ne [System.Windows.Automation.ControlType]::Button) {
    throw "Unexpected native role $($state.ControlType.ProgrammaticName) or name $($state.Name)"
}
if (-not $state.IsEnabled -or $state.BoundingRectangle.IsEmpty) { throw 'Unavailable native button' }
$invoke = $target.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern)
$invoke.Invoke()
Write-Output 'Invoked native Edit via UI Automation'
