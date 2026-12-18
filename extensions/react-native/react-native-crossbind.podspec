require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "react-native-crossbind"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = "crossbind Authors"

  s.platforms    = { :ios => min_ios_version_supported }
  s.source       = { :http => "https://crossbind.dev" }

  # Link only this SDK's archives, including transitive dependencies. No native build at pod install.
  s.preserve_paths = 'script/**/*'
  s.script_phase = {
    :name => 'crossbind',
    :script => 'set -e
cd "${PODS_ROOT}/../.."
CROSSBIND_PLATFORM=ios node "${PODS_TARGET_SRCROOT}/script/build_ios.js" "${CONFIGURATION}" "${PLATFORM_NAME}"',
    :execution_position => :before_compile,
    :always_out_of_date => '1'
  }
  s.user_target_xcconfig = {
    'OTHER_LDFLAGS' => '-ObjC @"$(PODS_ROOT)/../.crossbind/ios/$(PLATFORM_NAME).link"',
    'EXCLUDED_ARCHS[sdk=iphonesimulator*]' => 'x86_64'
  }
end
