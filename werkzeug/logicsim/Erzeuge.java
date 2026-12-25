// Erzeugt die LogicSim-Übungsdateien. Die Klassen im Paket logicsim bilden nur das Dateiformat nach.
// Aufruf im Ordner werkzeug: javac -d /tmp/ls logicsim/*.java && java -cp /tmp/ls logicsim.Erzeuge ../src/dateien
package logicsim;
import java.io.*;import java.util.Vector;import java.awt.*;
class Gate implements Serializable{static final long serialVersionUID=-6775454761569297690L;
 int gateimageheight=50,gateimagewidth=44,numInput=0,x,y;String imagename;Vector<Object> in=new Vector<>(16);int[] inputTypes=new int[16];String onimagename;boolean[] out=new boolean[16];
 Gate(int x,int y,String n,String on){this.x=x;this.y=y;imagename=n;onimagename=on;in.setSize(16);}}
class SWITCH extends Gate{static final long serialVersionUID=2459367526586913840L;boolean click=false;SWITCH(int x,int y){super(x,y,"Switch","Switch_on");}}
class LED extends Gate{static final long serialVersionUID=6576677427368074734L;Color color_on,color_off;LED(int x,int y){super(x,y,"LED","LED_on");}}
class TextLabel extends Gate{static final long serialVersionUID=6576677427368074734L;String text;TextLabel(int x,int y,String t){super(x,y,"TextLabel",null);gateimageheight=gateimagewidth=1;text=t;}}
class OR extends Gate{static final long serialVersionUID=9924257307317498L;OR(int x,int y){super(x,y,"OR",null);numInput=2;}}
class AND extends Gate{static final long serialVersionUID=4521959944440523564L;AND(int x,int y){super(x,y,"AND",null);numInput=2;}}
class Wire implements Serializable{static final long serialVersionUID=-7554728800898882892L;Vector<Object> nodes=new Vector<>();Polygon poly=new Polygon();
 @SuppressWarnings("removal") Wire(int... p){for(int i=0;i<p.length;i+=2){poly.addPoint(p[i],p[i+1]);nodes.add(new Boolean(false));}}}
class GateList implements Serializable{static final long serialVersionUID=3458986578856078326L;Vector<Object> gates=new Vector<>();}
public class Erzeuge{
 static GateList basis(int ledY,String a,String b,String c,String l){GateList g=new GateList();
  for(int y:new int[]{60,150,240})g.gates.add(new SWITCH(80,y));g.gates.add(new LED(480,ledY));
  g.gates.add(new TextLabel(80,40,a));g.gates.add(new TextLabel(80,130,b));g.gates.add(new TextLabel(80,220,c));g.gates.add(new TextLabel(480,ledY-20,l));return g;}
 static void schreibe(String d,String n,GateList g)throws IOException{try(ObjectOutputStream o=new ObjectOutputStream(new FileOutputStream(new File(d,n)))){o.writeObject(g);}}
 // Aufbau wie bei der Aufzugtür: unten verknüpft B mit C, oben kommt A dazu
 static GateList unten(boolean untenUnd,String...t){GateList g=basis(100,t[0],t[1],t[2],t[3]);Gate u=untenUnd?new AND(220,195):new OR(220,195),o=untenUnd?new OR(350,100):new AND(350,100);
  setze((Gate)g.gates.get(3),o,new Wire(400,125,480,125));setze(null,u,new Wire(130,175,170,175,170,200,220,200),new Wire(130,265,180,265,180,240,220,240));
  setze(null,o,new Wire(130,85,320,85,320,105,350,105),new Wire(270,220,310,220,310,145,350,145));g.gates.add(u);g.gates.add(o);return g;}
 static void setze(Gate led,Gate z,Wire... w){if(led!=null){led.in.set(0,w[0]);return;}for(int i=0;i<w.length;i++)z.in.set(i,w[i]);}
 public static void main(String[] a)throws Exception{String d=a[0];
  schreibe(a.length>1?a[1]:d,"LogicSim_Aufzugtuer_Loesung",unten(false,"A Stockwerk","B Taste","C Lichtschranke","T Tuer auf"));
  String[] t={"A Pumpe steht still","B Wasser zu warm","C Wasserstand niedrig","L Alarm"};
  schreibe(d,"LogicSim_Aquarium_Loesung",unten(true,t));
  GateList g=basis(150,t[0],t[1],t[2],t[3]);Gate o=new OR(220,105),u=new AND(350,150);
  setze((Gate)g.gates.get(3),null,new Wire(400,175,480,175));
  setze(null,o,new Wire(130,85,170,85,170,110,220,110),new Wire(130,175,170,175,170,150,220,150));
  setze(null,u,new Wire(270,130,310,130,310,155,350,155),new Wire(130,265,310,265,310,195,350,195));
  g.gates.add(o);g.gates.add(u);schreibe(d,"LogicSim_Aquarium_Fehlersuche",g);}}
