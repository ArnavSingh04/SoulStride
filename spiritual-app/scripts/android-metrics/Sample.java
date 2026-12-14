package app.soulstride.metrics;

import android.app.Instrumentation;
import android.app.UiAutomation;
import android.graphics.Rect;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.accessibility.AccessibilityNodeInfo;
import org.json.JSONArray;
import org.json.JSONObject;

// Standard Android test instrumentation on its own permissionless package.
// Only numeric timing data and named fixture controls may cross to stdout.
// uiautomator dump waits for an idle second. A live timer will starve it.
public final class Sample extends Instrumentation {
  private static final String APP="com.soulstride.spiritualapp.preview";
  private static void collect(AccessibilityNodeInfo n,JSONObject values)throws Exception{
    if(n==null||!APP.contentEquals(String.valueOf(n.getPackageName()))||n.isPassword())return;
    String id=String.valueOf(n.getViewIdResourceName());
    if(id.contains("/"))id=id.substring(id.lastIndexOf('/')+1);
    if(id.equals("lab-summary")||id.equals("lab-timing")||id.equals("lab-history")||id.equals("lab-position")){
      String v=String.valueOf(n.getContentDescription());
      if(v.length()<8192 && v.matches("[0-9,\\[\\]\\-]+"))values.put(id,new JSONArray(v));
    }
    if(n.isVisibleToUser()&&(id.equals("listen")||id.equals("stop-live")||id.equals("pin")||
        id.equals("rejoin")||id.equals("matched-line")||id.equals("previous-suggestion")||
        id.equals("pinned-line")||id.equals("browsing-line")||id.equals("manual-line")||
        id.equals("live-reading")||id.equals("pin-next")||id.equals("pin-previous"))){
      Rect r=new Rect();
      n.getBoundsInScreen(r);
      values.put(id,new JSONArray().put(r.centerX()).put(r.centerY()));
    }
    for(int i=0;i<n.getChildCount();i++)collect(n.getChild(i),values);
  }
  // Pin the exact two non-private controls in the release acceptance run.
  // No text or screenshots are read in this mode.
  private String target;
  private boolean visible(AccessibilityNodeInfo node){
    if(node==null || !APP.contentEquals(String.valueOf(node.getPackageName())) || node.isPassword())return false;
    String id=String.valueOf(node.getViewIdResourceName());
    if(node.isVisibleToUser() && (target.equals(id)||id.endsWith("/"+target)))return true;
    for(int i=0;i<node.getChildCount();i++)if(visible(node.getChild(i)))return true;
    return false;
  }
  @Override public void onCreate(Bundle args){
    if(args!=null)target=args.getString("waitFor");
    start();
  }
  @Override public void onStart(){
    Bundle b=new Bundle();
    try{
      if(!"ranchu".equals(Build.HARDWARE)&&!"goldfish".equals(Build.HARDWARE))throw new IllegalStateException();
      UiAutomation ui=getUiAutomation(UiAutomation.FLAG_DONT_SUPPRESS_ACCESSIBILITY_SERVICES);
      if("continue".equals(target)||"reader-line-1".equals(target)){
        long deadline=SystemClock.elapsedRealtime()+15000;
        while(SystemClock.elapsedRealtime()<deadline){
          AccessibilityNodeInfo root=ui.getRootInActiveWindow();
          if(root!=null && root.refresh() && visible(root)){
            b.putString("sample",Long.toString(SystemClock.elapsedRealtime()));
            break;
          }
          SystemClock.sleep(50);
        }
      }else if(target==null){
        JSONObject result=new JSONObject();
        collect(ui.getRootInActiveWindow(),result);
        if(result.has("lab-summary"))b.putString("sample",result.toString());
      }
    }catch(Exception ignored){}
    finish(b.containsKey("sample")?0:1,b);
  }
}
