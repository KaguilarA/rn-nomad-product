import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

function useSaved<T,>(key: string, initial: T) {
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { let active = true; AsyncStorage.getItem(key).then(raw => { if (active && raw) setValue(JSON.parse(raw)); }).catch(() => { if (active) setError('No pudimos recuperar los datos guardados.'); }).finally(() => { if (active) setReady(true); }); return () => { active = false; }; }, [key]);
  useEffect(() => { if (ready) AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => setError('No pudimos guardar los cambios.')); }, [key, value, ready]);
  return {value, setValue, ready, error};
}
function Button({label, onPress, active = false, disabled = false}: {label: string; onPress: () => void; active?: boolean; disabled?: boolean}) {
 return <Pressable accessibilityRole="button" accessibilityState={{selected: active, disabled}} disabled={disabled} onPress={onPress} style={({pressed}) => [s.button, active && s.active, {opacity: disabled ? .4 : pressed ? .65 : 1}]}><Text style={[s.buttonText, active && {color: '#fff'}]}>{label}</Text></Pressable>;
}
function Shell({children, eyebrow, title, subtitle}: {children: React.ReactNode; eyebrow: string; title: string; subtitle: string}) {
return <SafeAreaProvider><SafeAreaView style={s.safe}><StatusBar style="dark"/><KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page}><View style={s.brand}><Text style={s.logo}>●</Text><Text style={s.eyebrow}>{eyebrow}</Text><Text style={s.edition}>DEMO / 01</Text></View><Text style={s.title}>{title}</Text><Text style={s.subtitle}>{subtitle}</Text>{children}<Text style={s.footer}>HECHO CON REACT NATIVE  ·  PORTAFOLIO</Text></ScrollView></KeyboardAvoidingView></SafeAreaView></SafeAreaProvider>;
}
const BG='#f5f1ec', INK='#332920', ACCENT='#a45d36';
const colors=[{name:'Arena',hex:'#d8c2a5'},{name:'Bosque',hex:'#697966'},{name:'Noche',hex:'#353b43'}];
export default function App(){
const [color,setColor]=useState(0);const [quantity,setQuantity]=useState(1);const [notice,setNotice]=useState('');
const {value:cart,setValue:setCart,ready,error}=useSaved<{color:string;quantity:number}[]>('nomad.cart.v1',[]);
const count=cart.reduce((a,i)=>a+i.quantity,0);
return <Shell eyebrow="NOMAD / OBJECTS" title={'Diseñado para\nacompañarte.'} subtitle="Objetos simples. Días extraordinarios.">
<View style={[s.card,{backgroundColor:'#e9dfd2',alignItems:'center',paddingVertical:30}]}><View style={s.badge}><Text style={s.badgeText}>NUEVA COLECCIÓN / 01</Text></View><View style={{height:210,width:136,borderRadius:32,backgroundColor:colors[color].hex,borderWidth:3,borderColor:'#ffffff65',marginVertical:15,alignItems:'center',justifyContent:'center'}}><View style={{position:'absolute',top:-16,width:76,height:30,borderRadius:10,backgroundColor:'#36352e'}}/><Text style={{fontSize:14,letterSpacing:4,color:'#fff',fontWeight:'800'}}>NOMAD</Text><Text style={{fontSize:10,color:'#fff',marginTop:8}}>EVERYDAY / 750</Text></View><Text style={s.muted}>Ilustración del producto · 750 ml</Text></View>
<View style={s.row}><View style={{flex:1}}><Text style={s.section}>Everyday Bottle</Text><Text style={s.muted}>Acero inoxidable · 750 ml</Text></View><Text style={s.large}>$32</Text></View>
<Text style={s.muted}>Tu pausa, donde sea. Botella reutilizable con aislamiento de doble pared y un diseño que cabe en tu día.</Text>
<Text style={s.section}>Color / {colors[color].name}</Text><View style={s.row}>{colors.map((c,i)=><Button key={c.name} label={c.name} active={i===color} onPress={()=>setColor(i)}/>)}</View>
<View style={s.card}><View style={s.row}><Text style={[s.section,{flex:1}]}>Cantidad</Text><Button label="−" disabled={quantity===1} onPress={()=>setQuantity(quantity-1)}/><Text accessibilityLiveRegion="polite" style={s.section}>{quantity}</Text><Button label="+" disabled={quantity===10} onPress={()=>setQuantity(quantity+1)}/></View><Text style={s.muted}>Total: ${(quantity*32).toFixed(2)} USD</Text><Button label="Agregar a la bolsa →" disabled={!ready} active onPress={()=>{setCart([...cart,{color:colors[color].name,quantity}]);setNotice('Producto agregado a tu bolsa.');}}/></View>
{!!notice && <Text accessibilityLiveRegion="polite" style={s.muted}>{notice}</Text>}{!!error && <Text accessibilityRole="alert">{error}</Text>}
<View style={s.card}><Text style={s.section}>Tu bolsa · {count} artículos</Text>{!cart.length?<Text style={s.muted}>Tu próxima aventura empieza aquí.</Text>:<>{colors.map(c=>{const n=cart.filter(i=>i.color===c.name).reduce((a,i)=>a+i.quantity,0);return n?<Text key={c.name} style={s.muted}>{c.name} × {n} · ${n*32}</Text>:null;})}<Text style={s.section}>Subtotal · ${count*32} USD</Text><Button label="Vaciar bolsa" onPress={()=>{setCart([]);setNotice('Bolsa vaciada.');}}/></>}<Text style={s.muted}>Tienda de demostración. No procesa pagos ni pedidos reales.</Text></View>
</Shell>;
}

const s = StyleSheet.create({
 safe:{flex:1,backgroundColor:BG}, page:{width:'100%',maxWidth:560,alignSelf:'center',padding:24,paddingBottom:40,gap:20},
 brand:{flexDirection:'row',alignItems:'center',gap:10,marginTop:12,marginBottom:20},logo:{color:ACCENT,fontSize:26},eyebrow:{fontSize:13,fontWeight:'800',letterSpacing:2,color:INK},edition:{marginLeft:'auto',fontSize:10,color:'#6c746e',letterSpacing:1},
 title:{fontSize:46,fontWeight:'800',letterSpacing:-2,color:INK,lineHeight:50},subtitle:{fontSize:16,lineHeight:25,color:'#647067',marginBottom:4},
 card:{backgroundColor:'#fff',borderRadius:24,padding:22,gap:16,borderWidth:1,borderColor:'#e5e8e0'},row:{flexDirection:'row',alignItems:'center',gap:12,flexWrap:'wrap'},
 section:{fontSize:20,fontWeight:'700',color:INK},muted:{fontSize:13,color:'#647067',lineHeight:21},large:{fontSize:36,fontWeight:'800',color:INK},
 button:{minHeight:46,justifyContent:'center',paddingHorizontal:18,paddingVertical:12,borderRadius:16,backgroundColor:'#e9ece5'},active:{backgroundColor:ACCENT},buttonText:{fontSize:14,fontWeight:'700',color:INK},
 input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#d7ddd2',borderRadius:16,padding:16,fontSize:16,color:INK,minHeight:52},
 footer:{fontSize:10,letterSpacing:1.5,color:'#778276',textAlign:'center',marginTop:20},bar:{height:8,borderRadius:4,backgroundColor:'#e7eade',overflow:'hidden'},fill:{height:8,backgroundColor:ACCENT,borderRadius:4},
 badge:{alignSelf:'flex-start',borderRadius:20,backgroundColor:'#e9ece5',paddingHorizontal:12,paddingVertical:7},badgeText:{fontSize:11,letterSpacing:1,fontWeight:'700',color:INK},
});
