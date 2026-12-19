import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, StatusBar, Modal
} from 'react-native';

export default function App() {
  const [connected, setConnected] = useState(false);
  const [server, setServer] = useState('آلمان');
  const [showSettings, setShowSettings] = useState(false);
  const [language, setLanguage] = useState('fa');
  const en = language === 'en';

  const servers = ['آلمان', 'ترکیه', 'هلند'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080D19" />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>AMIR <Text style={styles.blue}>VPN</Text></Text>
          <Text style={styles.subtitle}>{en ? 'Fast & Secure Connection' : 'اتصال امن و سریع'}</Text>
        </View>
        <TouchableOpacity style={styles.badge} onPress={() => setShowSettings(true)}>
          <Text style={styles.badgeText}>⚙ تنظیمات</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statusBox}>
        <View style={[styles.dot, connected && styles.green]} />
        <Text style={styles.statusText}>
          {connected ? (en ? 'Demo connection active' : 'اتصال آزمایشی فعال است') : (en ? 'Ready to connect' : 'آماده اتصال')}
        </Text>
      </View>

      <View style={styles.main}>
        <View style={[styles.circle, connected && styles.circleActive]}>
          <View style={styles.innerCircle}>
            <Text style={styles.power}>⏻</Text>
          </View>
        </View>

        <Text style={styles.mainTitle}>
          {connected ? (en ? 'Connected!' : 'متصل شدی!') : (en ? 'Connect to the free world' : 'به دنیای آزاد وصل شو')}
        </Text>
        <Text style={styles.description}>
          {connected
            ? (en ? 'This is only demo mode.' : 'این فقط حالت نمایشی برنامه است.')
            : (en ? 'Tap the button below to start.' : 'برای شروع، دکمه زیر را لمس کن.')}
        </Text>

        <TouchableOpacity
          style={[styles.connectButton, connected && styles.disconnectButton]}
          onPress={() => setConnected(!connected)}
        >
          <Text style={styles.connectText}>
            {connected ? (en ? 'Disconnect Demo' : 'قطع اتصال آزمایشی') : (en ? 'Connect' : 'اتصال')}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.serverCard}>
        <Text style={styles.sectionTitle}>{en ? 'Select Server' : 'انتخاب سرور'}</Text>
        <View style={styles.serverRow}>
          {servers.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setServer(item)}
              style={[
                styles.serverItem,
                server === item && styles.selectedServer
              ]}
            >
              <Text style={styles.flag}>
                {item === 'آلمان' ? '🇩🇪' : item === 'ترکیه' ? '🇹🇷' : '🇳🇱'}
              </Text>
              <Text style={styles.serverName}>{en ? (item === 'آلمان' ? 'Germany' : item === 'ترکیه' ? 'Turkey' : 'Netherlands') : item}</Text>
              <Text style={styles.serverCheck}>
                {server === item ? (en ? '✓ Selected' : '✓ انتخاب شد') : (en ? 'Select' : 'انتخاب')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>AMIR VPN  •  نسخه آزمایشی 1.0</Text>
      </View>

      <Modal
        visible={showSettings}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSettings(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.settingsPanel}>
            <Text style={styles.settingsTitle}>{en ? 'AMIR VPN Settings' : 'تنظیمات AMIR VPN'}</Text>
            <Text style={styles.settingsInfo}>{en ? 'App version: 1.0 Demo' : 'نسخه برنامه: 1.0 آزمایشی'}</Text>
            <Text style={styles.settingsInfo}>{en ? 'Language' : 'زبان برنامه'}</Text>
            <View style={styles.languageRow}>
              <TouchableOpacity
                style={[styles.languageButton, language === 'fa' && styles.languageSelected]}
                onPress={() => setLanguage('fa')}
              >
                <Text style={styles.languageText}>🇮🇷 فارسی</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.languageButton, language === 'en' && styles.languageSelected]}
                onPress={() => setLanguage('en')}
              >
                <Text style={styles.languageText}>🇬🇧 English</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.settingsInfo}>{en ? 'Status: In development' : 'وضعیت: نسخه در حال توسعه'}</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowSettings(false)}
            >
              <Text style={styles.closeText}>{en ? 'Back to Home' : 'بازگشت به صفحه اصلی'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  languageRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  languageButton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    backgroundColor: '#192D47',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#344963',
  },
  languageSelected: {
    borderColor: '#35A7FF',
    backgroundColor: '#1A4568',
  },
  languageText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 22,
  },
  settingsPanel: {
    backgroundColor: '#142238',
    borderRadius: 22,
    padding: 25,
    borderWidth: 1,
    borderColor: '#268DE0',
  },
  settingsTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  settingsInfo: {
    color: '#B8C9DC',
    fontSize: 16,
    textAlign: 'right',
    marginBottom: 18,
  },
  closeButton: {
    backgroundColor: '#168BEB',
    padding: 15,
    borderRadius: 13,
    marginTop: 15,
  },
  closeText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#080D19',
    paddingHorizontal: 22,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 1,
  },
  blue: { color: '#35A7FF' },
  subtitle: {
    color: '#8793A8',
    fontSize: 13,
    marginTop: 5,
  },
  badge: {
    backgroundColor: '#172B48',
    borderWidth: 1,
    borderColor: '#287DCE',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  badgeText: { color: '#52B5FF', fontWeight: 'bold' },
  statusBox: {
    marginTop: 35,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121D2D',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 25,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#F5B942',
    marginRight: 9,
  },
  green: { backgroundColor: '#35D69A' },
  statusText: { color: '#D8E3F2', fontSize: 13 },
  main: {
    alignItems: 'center',
    marginTop: 42,
  },
  circle: {
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 2,
    borderColor: '#1765A5',
    backgroundColor: '#10243B',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 12,
  },
  circleActive: {
    borderColor: '#27C995',
    backgroundColor: '#10352F',
  },
  innerCircle: {
    width: 145,
    height: 145,
    borderRadius: 73,
    backgroundColor: '#183653',
    justifyContent: 'center',
    alignItems: 'center',
  },
  power: { color: '#65BDFF', fontSize: 75, fontWeight: '300' },
  mainTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 27,
  },
  description: {
    color: '#8997AC',
    fontSize: 13,
    marginTop: 10,
  },
  connectButton: {
    marginTop: 25,
    width: '85%',
    backgroundColor: '#168BEB',
    paddingVertical: 17,
    borderRadius: 17,
    alignItems: 'center',
  },
  disconnectButton: { backgroundColor: '#B34A55' },
  connectText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  serverCard: {
    marginTop: 38,
    backgroundColor: '#111B2B',
    borderRadius: 20,
    padding: 17,
    borderWidth: 1,
    borderColor: '#24344B',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'right',
  },
  serverRow: { gap: 9 },
  serverItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#19263A',
    padding: 12,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedServer: {
    borderColor: '#268DE0',
    backgroundColor: '#1A3450',
  },
  flag: { fontSize: 23, marginRight: 12 },
  serverName: { color: '#FFFFFF', fontSize: 15, flex: 1 },
  serverCheck: { color: '#62B9FF', fontSize: 12 },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingVertical: 18,
  },
  footerText: { color: '#64738A', fontSize: 11 },
});
