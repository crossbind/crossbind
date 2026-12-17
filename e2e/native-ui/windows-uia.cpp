// Build with the Windows SDK. Query the element through UI Automation from
// another process. A window class or a successful BM_CLICK proves neither
// the accessible role nor the availability of the Invoke pattern.
#include <windows.h>
#include <ole2.h>
#include <oleacc.h>
#include <UIAutomation.h>
#include <wrl/client.h>
#include <cstdio>
#include <cstdlib>
#include <string>

using Microsoft::WRL::ComPtr;

void check(HRESULT result, const char *step) {
    if (FAILED(result)) {
        std::fprintf(stderr, "UI Automation %s failed (0x%08lx)\n", step, static_cast<unsigned long>(result));
        std::exit(1);
    }
}

int inspect(DWORD pid, HWND handle) {
    DWORD actual = 0;
    if (!handle || !pid || !GetWindowThreadProcessId(handle, &actual) || pid != actual) return 2;
    ComPtr<IUIAutomation> client;
    check(CoCreateInstance(__uuidof(CUIAutomation), nullptr, CLSCTX_INPROC_SERVER,
                           IID_PPV_ARGS(client.GetAddressOf())), "create");
    ComPtr<IUIAutomationElement> button;
    check(client->ElementFromHandle(handle, &button), "button");
    int owner = 0;
    CONTROLTYPEID role = 0;
    BOOL enabled = FALSE;
    BSTR name = nullptr;
    RECT rect{};
    check(button->get_CurrentProcessId(&owner), "pid");
    check(button->get_CurrentControlType(&role), "role");
    check(button->get_CurrentIsEnabled(&enabled), "enabled");
    check(button->get_CurrentBoundingRectangle(&rect), "bounds");
    check(button->get_CurrentName(&name), "name");
    const std::wstring text(name ? name : L"");
    SysFreeString(name);
    std::printf("UI Automation role %d, enabled %d, bounds %ld x %ld\n", role, enabled,
                rect.right - rect.left, rect.bottom - rect.top);
    if (DWORD(owner) != pid || text != L"Edit" || !enabled || IsRectEmpty(&rect) || role != UIA_ButtonControlTypeId)
        return 3;
    ComPtr<IUIAutomationInvokePattern> invoke;
    check(button->GetCurrentPatternAs(UIA_InvokePatternId, IID_PPV_ARGS(invoke.GetAddressOf())), "pattern");
    if (!invoke) return 4;
    check(invoke->Invoke(), "invoke");
    std::puts("Invoked native Edit via UI Automation");
    return 0;
}

int main(int argc, char **argv) {
    if (argc != 3) return 2;
    check(CoInitializeEx(nullptr, COINIT_MULTITHREADED), "COM");
    const int result = inspect(std::strtoul(argv[1], nullptr, 10),
        reinterpret_cast<HWND>(std::strtoull(argv[2], nullptr, 10)));
    CoUninitialize();
    return result;
}
