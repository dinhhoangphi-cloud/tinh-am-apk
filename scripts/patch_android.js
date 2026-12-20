const fs = require('fs');
const path = require('path');

// 1. Bổ sung quyền chạy nền, rung phản hồi (VIBRATE), tải file & giữ âm thanh khi khóa màn hình
const manifestPath = path.join('android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let xml = fs.readFileSync(manifestPath, 'utf8');
  const perms = [
    'android.permission.INTERNET',
    'android.permission.ACCESS_NETWORK_STATE',
    'android.permission.WAKE_LOCK',
    'android.permission.FOREGROUND_SERVICE',
    'android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK',
    'android.permission.VIBRATE'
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

// 2. Vá activity_main.xml: tắt fitsSystemWindows để WebView tràn 100% từ đỉnh xuống đáy
const layoutPath = path.join('android', 'app', 'src', 'main', 'res', 'layout', 'activity_main.xml');
if (fs.existsSync(layoutPath)) {
  let lay = fs.readFileSync(layoutPath, 'utf8');
  lay = lay.replace(/android:fitsSystemWindows="true"/g, 'android:fitsSystemWindows="false"');
  if (!lay.includes('android:fitsSystemWindows')) {
    lay = lay.replace('<androidx.coordinatorlayout.widget.CoordinatorLayout', '<androidx.coordinatorlayout.widget.CoordinatorLayout android:fitsSystemWindows="false"');
  }
  fs.writeFileSync(layoutPath, lay, 'utf8');
  console.log('-> Da cap nhat activity_main.xml (fitsSystemWindows=false)');
}

// 3. Nâng cấp MainActivity.java: Full Edge-to-Edge chuẩn Android 10-16 + đẩy --safe-top/--safe-bottom vào CSS + đổi màu icon hệ thống theo Sáng/Tối
const mainActPath = path.join('android', 'app', 'src', 'main', 'java', 'vn', 'tinham', 'mayphatkinh', 'MainActivity.java');
if (fs.existsSync(mainActPath)) {
  const javaCode = `package vn.tinham.mayphatkinh;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private int lastTopDp = 0;
    private int lastBottomDp = 0;
    private boolean currentIsDark = true;

    private void applyEdgeToEdge(boolean isDark) {
        currentIsDark = isDark;
        Window window = getWindow();
        if (window == null) return;
        WindowCompat.setDecorFitsSystemWindows(window, false);
        window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS | WindowManager.LayoutParams.FLAG_TRANSLUCENT_NAVIGATION);
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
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
        int bgColor = Color.parseColor(isDark ? "#110d0b" : "#f8f3e8");
        View decor = window.getDecorView();
        if (decor != null) {
            decor.setBackgroundColor(bgColor);
            WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, decor);
            if (controller != null) {
                controller.setAppearanceLightStatusBars(!isDark);
                controller.setAppearanceLightNavigationBars(!isDark);
            }
        }
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().setBackgroundColor(bgColor);
        }
    }

    private void pushSafeAreaToWebView() {
        if (this.bridge == null || this.bridge.getWebView() == null) return;
        final WebView wv = this.bridge.getWebView();
        final String js = "document.documentElement.style.setProperty('--safe-top','" + lastTopDp + "px');"
                + "document.documentElement.style.setProperty('--safe-bottom','" + lastBottomDp + "px');";
        wv.post(() -> wv.evaluateJavascript(js, null));
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applyEdgeToEdge(true);

        View content = findViewById(android.R.id.content);
        if (content != null) {
            content.setFitsSystemWindows(false);
            ViewCompat.setOnApplyWindowInsetsListener(content, (v, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                        WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
                float density = getResources().getDisplayMetrics().density;
                if (density <= 0f) density = 1f;
                lastTopDp = Math.round(bars.top / density);
                lastBottomDp = Math.round(bars.bottom / density);
                v.setPadding(0, 0, 0, ime.bottom);
                pushSafeAreaToWebView();
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(content);
        }

        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView wv = this.bridge.getWebView();
            wv.setFitsSystemWindows(false);
            WebSettings settings = wv.getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);
            wv.addJavascriptInterface(new Object() {
                @JavascriptInterface
                public void setSystemBars(final boolean isDark) {
                    runOnUiThread(() -> {
                        applyEdgeToEdge(isDark);
                        pushSafeAreaToWebView();
                    });
                }

                @JavascriptInterface
                public void requestSafeArea() {
                    runOnUiThread(() -> pushSafeAreaToWebView());
                }
            }, "TinhAmNative");
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        applyEdgeToEdge(currentIsDark);
        View content = findViewById(android.R.id.content);
        if (content != null) {
            ViewCompat.requestApplyInsets(content);
        }
        pushSafeAreaToWebView();
    }

    @Override
    public void onPause() {
        super.onPause();
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().onResume();
            this.bridge.getWebView().resumeTimers();
        }
    }
}
`;
  fs.writeFileSync(mainActPath, javaCode, 'utf8');
  console.log('-> Da nang cap MainActivity.java (Full Edge-to-Edge, SafeArea bridge & phat kinh nen)');
}

// 4. Cấu hình build.gradle: tăng versionCode/versionName lên v1.6.0 (cài đè giữ Tràng Hạt 108) & không nén lại MP3
const gradlePath = path.join('android', 'app', 'build.gradle');
if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode 16');
  gradle = gradle.replace(/versionName\s+"[^"]*"/, 'versionName "1.6.0"');
  if (!gradle.includes("noCompress 'mp3'")) {
    if (gradle.includes('aaptOptions {')) {
      gradle = gradle.replace('aaptOptions {', "aaptOptions {\n        noCompress 'mp3'");
    } else {
      gradle = gradle.replace('android {', "android {\n    aaptOptions {\n        noCompress 'mp3'\n    }");
    }
  }
  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log('-> Da toi uu build.gradle (versionCode 16, versionName 1.6.0, noCompress mp3)');
}

// 5. Vá toàn bộ styles.xml (cả AppTheme, NoActionBar & NoActionBarLaunch) sang trong suốt & không viền đen/trắng
const stylesPath = path.join('android', 'app', 'src', 'main', 'res', 'values', 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let sy = fs.readFileSync(stylesPath, 'utf8');
  const styleInject = [
    '        <item name="android:windowBackground">#110d0b</item>',
    '        <item name="android:statusBarColor">@android:color/transparent</item>',
    '        <item name="android:navigationBarColor">@android:color/transparent</item>',
    '        <item name="android:windowTranslucentStatus">false</item>',
    '        <item name="android:windowTranslucentNavigation">false</item>',
    '        <item name="android:windowDrawsSystemBarBackgrounds">true</item>'
  ].join('\n');

  if (!sy.includes('android:windowDrawsSystemBarBackgrounds')) {
    sy = sy.replace(/<\/style>/g, styleInject + '\n    </style>');
    fs.writeFileSync(stylesPath, sy, 'utf8');
    console.log('-> Da cap nhat toan bo styles.xml (tran vien trong suot 100%)');
  }
}

// 6. Chuẩn hóa tên ứng dụng tiếng Việt "Tịnh Âm"
const stringsPath = path.join('android', 'app', 'src', 'main', 'res', 'values', 'strings.xml');
if (fs.existsSync(stringsPath)) {
  let st = fs.readFileSync(stringsPath, 'utf8');
  st = st.replace(/<string name="app_name">.*?<\/string>/, '<string name="app_name">Tịnh Âm</string>');
  st = st.replace(/<string name="title_activity_main">.*?<\/string>/, '<string name="title_activity_main">Tịnh Âm</string>');
  fs.writeFileSync(stringsPath, st, 'utf8');
  console.log('-> Da chuan hoa ten ung dung "Tinh Am"');
}
