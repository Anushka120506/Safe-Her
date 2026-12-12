import React, { useEffect, useState } from 'react';
import { Alert, Linking, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';

const STORAGE_NOTE = 'Demo version: contacts are held only in app memory and reset when the app restarts.';

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locationText, setLocationText] = useState('Location not shared yet');

  function addContact() {
    if (!name.trim() || !/^[+0-9() -]{7,20}$/.test(phone.trim())) {
      Alert.alert('Check details', 'Enter a name and a valid phone number.'); return;
    }
    setContacts([...contacts, { id: String(Date.now()), name: name.trim(), phone: phone.trim() }]);
    setName(''); setPhone('');
  }

  async function getLocation() {
    try {
      setLocationText('Requesting permission…');
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) { setLocationText('Location permission unavailable'); return; }
      const result = await Location.getCurrentPositionAsync({});
      setLocationText(`${result.coords.latitude.toFixed(5)}, ${result.coords.longitude.toFixed(5)}`);
      Alert.alert('Location retrieved', 'This prototype displays your coordinates on this device only. It does not send them to contacts.');
    } catch { setLocationText('Could not retrieve location'); }
  }

  function confirmSos() {
    Alert.alert('SOS demo', 'This is only a prototype. It will not send an alert, call anyone, or share your location. If you are in immediate danger in India, call 112.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Call 112', onPress: () => Linking.openURL('tel:112').catch(() => Alert.alert('Unable to open dialer', 'Please dial 112 manually.')) }
    ]);
  }

  return <SafeAreaView style={s.safe}>
    <StatusBar style="dark"/>
    <ScrollView contentContainerStyle={s.container}>
      <View style={s.header}><View style={s.logo}><Text style={s.logoText}>✓</Text></View><Text style={s.brand}>safeher</Text><Text style={s.tag}>PERSONAL SAFETY COMPANION</Text></View>
      <Text style={s.eyebrow}>YOUR SAFETY MATTERS</Text>
      <Text style={s.title}>A little more safety.{"\n"}<Text style={s.blue}>Every step of the way.</Text></Text>
      <Text style={s.sub}>Your trusted contacts and essential safety tools, together in one place.</Text>

      <View style={s.sosCard}>
        <View style={{ flex: 1 }}><Text style={s.redLabel}>EMERGENCY ASSISTANCE</Text><Text style={s.cardTitle}>Need help right now?</Text><Text style={s.muted}>Open the emergency shortcut.</Text></View>
        <TouchableOpacity accessibilityLabel="SOS demo" style={s.sos} onPress={confirmSos}><Text style={s.sosText}>SOS</Text></TouchableOpacity>
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>Trusted contacts</Text><Text style={s.muted}>People you choose to reach out to</Text>
        <TextInput style={s.input} placeholder="Contact name" value={name} onChangeText={setName}/>
        <TextInput style={s.input} placeholder="Phone number" keyboardType="phone-pad" value={phone} onChangeText={setPhone}/>
        <TouchableOpacity style={s.primary} onPress={addContact}><Text style={s.primaryText}>+  Add contact</Text></TouchableOpacity>
        {contacts.length === 0 ? <Text style={s.empty}>No contacts added yet.</Text> : contacts.map(c=><View style={s.contact} key={c.id}><View style={s.avatar}><Text style={s.avatarText}>{c.name[0].toUpperCase()}</Text></View><View style={{ flex: 1 }}><Text style={s.contactName}>{c.name}</Text><Text style={s.muted}>{c.phone}</Text></View><TouchableOpacity onPress={()=>setContacts(contacts.filter(x=>x.id!==c.id))}><Text style={s.remove}>Remove</Text></TouchableOpacity></View>)}
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>My location</Text><Text style={s.muted}>Only retrieved when you request it</Text>
        <Text style={s.location}>{locationText}</Text>
        <TouchableOpacity style={s.secondary} onPress={getLocation}><Text style={s.secondaryText}>Get my location</Text></TouchableOpacity>
        <Text style={s.small}>{STORAGE_NOTE}</Text>
      </View>

      <View style={s.helpline}>
        <Text style={s.redLabel}>INDIA EMERGENCY NUMBER</Text><Text style={s.number}>112</Text>
        <Text style={s.muted}>For immediate emergency assistance in India.</Text>
        <TouchableOpacity style={s.whiteButton} onPress={()=>Linking.openURL('tel:112').catch(()=>Alert.alert('Unable to open dialer','Please dial 112 manually.'))}><Text style={s.secondaryText}>Call 112</Text></TouchableOpacity>
      </View>
      <Text style={s.footer}>SafeHer · Built with care · Prototype v1.0</Text>
    </ScrollView>
  </SafeAreaView>;
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#f7f8fb'},container:{padding:20,paddingBottom:40},
  header:{flexDirection:'row',alignItems:'center',marginBottom:34},logo:{width:36,height:36,borderRadius:11,backgroundColor:'#e9f1ff',alignItems:'center',justifyContent:'center'},logoText:{fontSize:23,color:'#315fba',fontWeight:'800'},brand:{fontSize:21,fontWeight:'800',color:'#182238',marginLeft:9},tag:{fontSize:8,color:'#8994a6',marginLeft:'auto',letterSpacing:1},
  eyebrow:{fontSize:11,color:'#5675ae',fontWeight:'800',letterSpacing:1.5},title:{fontSize:34,lineHeight:40,fontWeight:'800',color:'#182238',marginTop:12,letterSpacing:-1},blue:{color:'#5374b2'},sub:{fontSize:14,color:'#69758a',lineHeight:21,marginTop:10,marginBottom:23},
  sosCard:{backgroundColor:'#fff',borderRadius:16,borderWidth:1,borderColor:'#e8ebf1',padding:18,flexDirection:'row',alignItems:'center',marginBottom:16},redLabel:{fontSize:10,color:'#c04c55',fontWeight:'800',letterSpacing:1},cardTitle:{fontSize:17,fontWeight:'750',color:'#182238',marginTop:8},muted:{fontSize:12,color:'#7e899b',marginTop:5,lineHeight:18},sos:{width:78,height:78,borderRadius:40,backgroundColor:'#d94d59',borderWidth:6,borderColor:'#ffeaec',alignItems:'center',justifyContent:'center'},sosText:{fontSize:22,color:'#fff',fontWeight:'900'},
  card:{backgroundColor:'#fff',borderRadius:15,borderWidth:1,borderColor:'#e8ebf1',padding:18,marginBottom:16},input:{borderWidth:1,borderColor:'#e1e6ee',borderRadius:9,padding:12,fontSize:14,marginTop:12,color:'#182238'},primary:{backgroundColor:'#496cae',borderRadius:9,padding:13,alignItems:'center',marginTop:12},primaryText:{color:'#fff',fontWeight:'700',fontSize:13},empty:{textAlign:'center',color:'#8994a6',fontSize:12,padding:18},contact:{flexDirection:'row',alignItems:'center',borderTopWidth:1,borderTopColor:'#f0f2f6',paddingVertical:12,marginTop:10},avatar:{width:34,height:34,borderRadius:18,backgroundColor:'#eaf0fa',alignItems:'center',justifyContent:'center',marginRight:10},avatarText:{color:'#4c6ca5',fontWeight:'800'},contactName:{fontSize:13,fontWeight:'700',color:'#182238'},remove:{fontSize:11,color:'#c04c55'},
  location:{fontSize:13,color:'#64748b',marginVertical:17},secondary:{backgroundColor:'#edf2fa',padding:13,borderRadius:9,alignItems:'center'},secondaryText:{color:'#385b98',fontWeight:'700',fontSize:13},small:{fontSize:10,color:'#929bad',lineHeight:15,marginTop:10},helpline:{backgroundColor:'#eef3fb',borderRadius:15,padding:20,marginBottom:12},number:{fontSize:34,fontWeight:'900',color:'#2e518e',marginTop:4},whiteButton:{backgroundColor:'#fff',padding:13,borderRadius:9,alignItems:'center',marginTop:13},footer:{textAlign:'center',color:'#a1a9b6',fontSize:11,marginTop:18}
});