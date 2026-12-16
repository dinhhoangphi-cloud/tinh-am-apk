const fs = require('fs');
const path = require('path');

// 1. Bổ sung quyền chạy nền, tải file & giữ âm thanh khi khóa màn hình vào AndroidManifest.xml
const manifestPath = path.join('android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let xml = fs.readFileSync(manifestPath, 'utf8');
  const perms = [
    'android.permission.INTERNET',
    'android.permission.ACCESS_NETWORK_STATE',
    'android.permission.WAKE_LOCK',
    'android.permission.FOREGROUND_SERVICE',
    'android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK'
  ];
  for (const p of perms) {
    if (!xml.includes(p)) {
      xml = xml.replace('</manifest>', `    <uses-permission android:name="${p}" />\n</manifest>`);
    }
  }
  if (!xml.includes('android:usesCleartextTraffic')) {
    xml = xml.replace('<application', '<application android:usesCleartextTraffic="true"');
  }
  fs.writeFileSync(manifestPath, xml, 'utf8');
  console.log('-> Da cap nhat AndroidManifest.xml');
}

// 2. Nâng cấp MainActivity.java: Ép Edge-to-Edge Full Screen trên mọi Android + phát kinh nền
const mainActPath = path.join('android', 'app', 'src', 'main', 'java', 'vn', 'tinham', 'mayphatkinh', 'MainActivity.java');
if (fs.existsSync(mainActPath)) {
  const javaCode = `package vn.tinham.mayphatkinh;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.WebSettings;
import androidx.core.view.WindowCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Ép toàn màn hình Edge-to-Edge thật sự trên mọi máy Android (loại bỏ hoàn toàn dải trắng trên/dưới)
        Window window = getWindow();
        if (window != null) {
            WindowCompat.setDecorFitsSystemWindows(window, false);
            window.setStatusBarColor(Color.TRANSPARENT);
            window.setNavigationBarColor(Color.TRANSPARENT);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                window.setNavigationBarContrastEnforced(false);
                window.setStatusBarContrastEnforced(false);
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                WindowManager.LayoutParams lp = window.getAttributes();
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                window.setAttributes(lp);
            }
            View decor = window.getDecorView();
            if (decor != null) {
                decor.setBackgroundColor(Color.parseColor("#110d0b"));
            }
        }
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().setBackgroundColor(Color.parseColor("#110d0b"));
            WebSettings settings = this.bridge.getWebView().getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);
        }
    }

    @Override
    public void onPause() {
        super.onPause();
        // Giữ âm thanh niệm kinh & bộ đếm hẹn giờ hoạt động liên tục khi tắt màn hình
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().onResume();
            this.bridge.getWebView().resumeTimers();
        }
    }
}
`;
  fs.writeFileSync(mainActPath, javaCode, 'utf8');
  console.log('-> Da nang cap MainActivity.java (Full Edge-to-Edge & phat kinh nen)');
}

// 3. Cấu hình build.gradle không nén lại MP3
const gradlePath = path.join('android', 'app', 'build.gradle');
if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  if (!gradle.includes("noCompress 'mp3'")) {
    if (gradle.includes('aaptOptions {')) {
      gradle = gradle.replace('aaptOptions {', "aaptOptions {\n        noCompress 'mp3'");
    } else {
      gradle = gradle.replace('android {', "android {\n    aaptOptions {\n        noCompress 'mp3'\n    }");
    }
  }
  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log('-> Da toi uu build.gradle (noCompress mp3)');
}

// 4. Đổi nền gốc Android styles.xml sang nâu trầm #110d0b & thanh hệ thống trong suốt
const stylesPath = path.join('android', 'app', 'src', 'main', 'res', 'values', 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let sy = fs.readFileSync(stylesPath, 'utf8');
  if (!sy.includes('android:windowBackground')) {
    sy = sy.replace('</style>', `        <item name="android:windowBackground">#110d0b</item>\n        <item name="android:statusBarColor">@android:color/transparent</item>\n        <item name="android:navigationBarColor">@android:color/transparent</item>\n    </style>`);
    fs.writeFileSync(stylesPath, sy, 'utf8');
    console.log('-> Da cap nhat styles.xml nen nau tram #110d0b');
  }
}

// 5. Chuẩn hóa tên ứng dụng tiếng Việt "Tịnh Âm"
const stringsPath = path.join('android', 'app', 'src', 'main', 'res', 'values', 'strings.xml');
if (fs.existsSync(stringsPath)) {
  let st = fs.readFileSync(stringsPath, 'utf8');
  st = st.replace(/<string name="app_name">.*?<\/string>/, '<string name="app_name">Tịnh Âm</string>');
  st = st.replace(/<string name="title_activity_main">.*?<\/string>/, '<string name="title_activity_main">Tịnh Âm</string>');
  fs.writeFileSync(stringsPath, st, 'utf8');
  console.log('-> Da chuan hoa ten ung dung "Tinh Am"');
}
