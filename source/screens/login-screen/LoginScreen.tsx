import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';
import CustomInput from '../../core/widget/Input';
import CustomButton from '../../core/widget/Button';

const LoginScreen = () => {
  return (
    <View style={styles.column} >
        <View style={styles.logo}>
            <View>
                <Ionicons name="wallet" size={40} color="#fff" />
            </View>
        </View>
        <Text style={styles.t1}>Chào mừng trở lại!</Text>
        <Text style={styles.t2}>Đăng nhập để quản lí chi tiêu của bạn</Text>
        <CustomInput
            placeholder="Email"
            icon="mail-outline"
        />
        <CustomInput
            placeholder="Mật khẩu"
            icon="lock-closed-outline"
        secure={true}
        />
        <CustomButton
            title="Đăng nhập"
            onPress={() => console.log("Pressed!")}
        />
        <View style = {styles.row}>
            <Text>Chưa có tài khoản? </Text>
            <Text onPress={() => console.log("Pressed!")} style={styles.tr1}>
                Đăng ký ngay
            </Text>
        </View>
    </View>
  )
}

export default LoginScreen;

const styles = StyleSheet.create({
  column: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  logo: {
    width: 90,
    height: 90,
    backgroundColor: "#111",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  t1: {
    marginTop: 20,
    fontSize: 25,
    fontWeight: 'bold'
  },
  t2: {
    fontSize: 16,
    color: '#808080',
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    marginTop: 20,
  },
  tr1: {
    fontWeight:'bold'
  }
});