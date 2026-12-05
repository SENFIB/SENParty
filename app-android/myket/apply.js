// Adds Myket billing (native plugin + gradle settings) to the generated android project.
// Run from app-android after "npx cap add android": node myket/apply.js
const fs = require('fs'), path = require('path');
const KEY = process.env.MYKET_KEY || 'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDHepi2xYDkcqthw0DuM98xm+2QtetR1bM848Mxgy1VD4paNqJYI0060PAbQut/Z8nC2fPdNaoZNfKvRU0TlB2EDsmW6Xxlp9331KOBEr8GjOXBUrDXwI0fxxDRHXU4vBITfTQyZC1byXhY2otUGq7Seb7Q6HGa3Xqcah1F+fKDuQIDAQAB';
const root = path.join(process.cwd(), 'android');
function die(m) { console.error('MYKET-APPLY FAILED: ' + m); process.exit(1); }
function walk(d, o) { o = o || []; for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p, o); else o.push(p); } return o; }

const javaRoot = path.join(root, 'app/src/main/java');
if (!fs.existsSync(javaRoot)) die('android project not found');
const main = walk(javaRoot).find(p => /MainActivity\.java$/.test(p));
if (!main) die('MainActivity.java not found');
const pm = /package\s+([\w.]+)\s*;/.exec(fs.readFileSync(main, 'utf8'));
if (!pm) die('package not found');
const PKG = pm[1];
const dir = path.dirname(main);

const plugin = `package __PKG__;

import android.app.Activity;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import ir.myket.billingclient.IabHelper;
import ir.myket.billingclient.util.Purchase;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CapacitorPlugin(name = "MyketBilling")
public class MyketBillingPlugin extends Plugin {
  private static final String KEY = "__KEY__";
  private static final List<String> SKUS = Arrays.asList("premium_1m", "premium_3m", "premium_6m", "premium_9m", "premium_12m");
  private IabHelper helper;
  private boolean ready = false;
  private String err = "";
  private final Map<String, Purchase> pend = new HashMap<>();

  @Override
  public void load() {
    setup();
  }

  private void setup() {
    final Activity a = getActivity();
    if (a == null || helper != null) return;
    a.runOnUiThread(() -> {
      try {
        helper = new IabHelper(a, KEY);
        helper.startSetup(result -> {
          if (result.isSuccess()) { ready = true; err = ""; }
          else { err = String.valueOf(result.getMessage()); }
        });
      } catch (Throwable t) {
        err = String.valueOf(t);
      }
    });
  }

  private JSObject toJs(Purchase p) {
    JSObject o = new JSObject();
    o.put("sku", p.getSku());
    o.put("token", p.getToken());
    o.put("orderId", p.getOrderId());
    o.put("originalJson", p.getOriginalJson());
    o.put("signature", p.getSignature());
    o.put("payload", p.getDeveloperPayload());
    o.put("state", p.getPurchaseState());
    return o;
  }

  @PluginMethod
  public void status(PluginCall call) {
    setup();
    JSObject r = new JSObject();
    r.put("ready", ready);
    r.put("error", err);
    call.resolve(r);
  }

  @PluginMethod
  public void pending(PluginCall call) {
    if (!ready || helper == null) { call.reject("not_ready:" + err); return; }
    final Activity a = getActivity();
    a.runOnUiThread(() -> {
      try {
        helper.queryInventoryAsync(true, SKUS, (res, inv) -> {
          if (res.isFailure() || inv == null) { call.reject("inv:" + res.getMessage()); return; }
          JSArray arr = new JSArray();
          for (String s : SKUS) {
            Purchase p = inv.getPurchase(s);
            if (p != null) { pend.put(p.getToken(), p); arr.put(toJs(p)); }
          }
          JSObject r = new JSObject();
          r.put("items", arr);
          call.resolve(r);
        });
      } catch (Throwable t) {
        call.reject("inv_ex:" + t);
      }
    });
  }

  @PluginMethod
  public void buy(PluginCall call) {
    final String sku = call.getString("sku", "");
    final String payload = call.getString("payload", "");
    if (!SKUS.contains(sku)) { call.reject("bad_sku"); return; }
    if (!ready || helper == null) { call.reject("not_ready:" + err); return; }
    final Activity a = getActivity();
    a.runOnUiThread(() -> {
      try {
        helper.launchPurchaseFlow(a, sku, (result, purchase) -> {
          if (result.isFailure() || purchase == null) { call.reject("buy:" + result.getMessage()); return; }
          pend.put(purchase.getToken(), purchase);
          call.resolve(toJs(purchase));
        }, payload);
      } catch (Throwable t) {
        call.reject("buy_ex:" + t);
      }
    });
  }

  @PluginMethod
  public void consume(PluginCall call) {
    final String token = call.getString("token", "");
    final Purchase p = pend.get(token);
    if (p == null) { call.reject("no_purchase"); return; }
    if (!ready || helper == null) { call.reject("not_ready:" + err); return; }
    final Activity a = getActivity();
    a.runOnUiThread(() -> {
      try {
        helper.consumeAsync(p, (pu, res) -> {
          if (res.isSuccess()) { pend.remove(token); call.resolve(); }
          else { call.reject("consume:" + res.getMessage()); }
        });
      } catch (Throwable t) {
        call.reject("consume_ex:" + t);
      }
    });
  }

  @Override
  protected void handleOnDestroy() {
    try { if (helper != null) helper.dispose(); } catch (Throwable t) { }
    helper = null;
    ready = false;
  }
}
`;

const mainJava = `package __PKG__;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    registerPlugin(MyketBillingPlugin.class);
    super.onCreate(savedInstanceState);
  }
}
`;

fs.writeFileSync(path.join(dir, 'MyketBillingPlugin.java'), plugin.replace(/__PKG__/g, PKG).replace(/__KEY__/g, KEY));
fs.writeFileSync(main, mainJava.replace(/__PKG__/g, PKG));

// 1) Myket maven repository (root build.gradle)
const rootGradle = path.join(root, 'build.gradle');
if (!fs.existsSync(rootGradle)) die('root build.gradle not found');
let rg = fs.readFileSync(rootGradle, 'utf8');
if (!rg.includes('maven.myket.ir')) {
  rg += "\nallprojects {\n    repositories {\n        maven { url 'https://maven.myket.ir' }\n    }\n}\n";
  fs.writeFileSync(rootGradle, rg);
}

// 2) app/build.gradle: placeholders + dependency
const appGradle = path.join(root, 'app/build.gradle');
if (!fs.existsSync(appGradle)) die('app/build.gradle not found');
let ag = fs.readFileSync(appGradle, 'utf8');
if (!ag.includes('ir.myket:billing')) {
  if (!/defaultConfig\s*\{/.test(ag)) die('defaultConfig not found');
  if (!/\ndependencies\s*\{/.test(ag)) die('dependencies block not found');
  ag = ag.replace(/defaultConfig\s*\{/, 'defaultConfig {\n        manifestPlaceholders = [marketApplicationId: "ir.mservices.market", marketBindAddress: "ir.mservices.market.InAppBillingService.BIND", marketPermission: "ir.mservices.market.BILLING"]');
  ag = ag.replace(/\ndependencies\s*\{/, "\ndependencies {\n    implementation 'ir.myket:billing:2.3'");
  fs.writeFileSync(appGradle, ag);
}
console.log('Myket billing applied. package=' + PKG);
