# How to build

> 由于uniapp对x86_64架构模拟器的支持有限，因此把基于uniapp开发的应用先构建为H5页面，再用Capacitor打包成APK

## 从uniapp构建H5页面

```bash
pnpm install

# 此处可能会出现 Warning: Ignored build scripts.
# 此时需运行以下命令允许运行构建脚本
pnpm approve-builds

# 在浏览器中实时测试
pnpm run dev:h5

# build为h5页面
pnpm build:h5
```

## 从H5页面构建APP

首先将dist/build/h5目录下的文件复制到一个新的文件夹下的www目录下（这是Capacitor源文件的默认目录，可以随意起名），在此新文件夹（www文件夹的上级）下运行：

```bash
pnpm init

# 安装 Capacitor 7 (适配 Node 16/18/20)
pnpm install @capacitor/core@7 @capacitor/cli@7 @capacitor/android@7 @capacitor/app@7

npx cap init # 此时输入初始化信息

npx cap add android
# 此时在项目目录下已生成android文件夹，可以用android studio build了

# 可选：修改图标，在项目根目录新建assets文件夹，放入logo.png
pnpm install @capacitor/assets --save-dev
npx capacitor-assets generate --android

# 每次对www目录下内容修改后同步到Android项目中
npx cap sync
```

此时即可用Android Studio打开项目目录下的android文件夹，待加载完成后可进行运行，打包等操作。

## 允许HTTP

由于从 Android 9 (API Level 28) 开始系统默认禁用了所有的http流量，而后端回调接口又皆为http协议，因此需要修改应用的配置文件以允许使用http，操作如下：

1. 在Capacitor项目的根目录下的`capacitor.config.json`文件中添加以下注释中包裹的项，例如：

```json
{
  "appId": "com.test.jingdian",
  "appName": "京店",
  "webDir": "www",
  // 添加以下内容
  "android": {
    "allowMixedContent": true
  },
  "server": {
    "androidScheme": "http",
    "cleartext": true
  }
  // 添加以上内容
}
```

添加之后使用`npx cap sync`同步项目。

2. 在Android项目的`AndroidManifest.xml`文件的`application`字段中添加以下内容：

```xml
<!-- AndroidManifest.xml -->
<application
    android:usesCleartextTraffic="true"
    ...>
    ...</application>
```

## 添加位置信息权限

> 由于回退了定位功能，此项无需配置，亦无需`pnpm install @capacitor/geolocation@7`

将chilemei和tuantuan的Android项目的`AndroidManifest.xml`文件的Permissions修改为以下内容：

```xml
    <!-- Permissions -->

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
</manifest>
```
