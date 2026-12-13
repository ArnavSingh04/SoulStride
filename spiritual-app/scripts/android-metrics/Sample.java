package app.soulstride.metrics;

import android.app.Instrumentation;
import android.app.UiAutomation;
import android.graphics.Rect;
import android.os.Build;
import android.os.Bundle;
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
    if(id.equals("lab-summary")||id.equals("lab-timing")){
      String v=String.valueOf(n.getContentDescription());
      if(v.length()<8192 && v.matches("[0-9,\\[\\]\\-]+"))values.put(id,new JSONArray(v));
    }
    if(n.isVisibleToUser()&&(id.equals("listen")||id.equals("stop-live")||id.equals("pin")||
        id.equals("rejoin")||id.equals("matched-line"))){
      Rect r=new Rect();
      n.getBoundsInScreen(r);
      values.put(id,new JSONArray().put(r.centerX()).put(r.centerY()));
    }
    for(int i=0;i<n.getChildCount();i++)collect(n.getChild(i),values);
  }
  @Override public void onCreate(Bundle args){start();}
  @Override public void onStart(){
    Bundle b=new Bundle();
    try{
      if(!"ranchu".equals(Build.HARDWARE)&&!"goldfish".equals(Build.HARDWARE))throw new IllegalStateException();
      UiAutomation ui=getUiAutomation(UiAutomation.FLAG_DONT_SUPPRESS_ACCESSIBILITY_SERVICES);
      JSONObject result=new JSONObject();
      collect(ui.getRootInActiveWindow(),result);
      if(result.has("lab-summary"))b.putString("sample",result.toString());
    }catch(Exception ignored){}
    finish(b.containsKey("sample")?0:1,b);
  }
}
