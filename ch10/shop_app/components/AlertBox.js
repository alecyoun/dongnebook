import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { setWebAlert } from '../utils/alert';
import { colors, fontSize, spacing } from '../styles/global';

// 웹에서 실행할 때 알림 창 대신 보여 주는 알림 상자
export default function AlertBox() {
  const [alert, setAlert] = useState(null);
  useEffect(() => setWebAlert(setAlert), []);
  if (!alert) return null;

  return (
    <Modal transparent visible animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <Text style={styles.title}>{alert.title}</Text>
          {alert.message ? <Text style={styles.message}>{alert.message}</Text> : null}
          <TouchableOpacity style={styles.button} onPress={() => setAlert(null)}>
            <Text style={styles.buttonText}>확인</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  box: { width: 290, backgroundColor: '#fff', borderRadius: 12, padding: spacing.large },
  title: { fontSize: fontSize.normal, fontWeight: 'bold', color: colors.text },
  message: { fontSize: 15, color: colors.subText, marginTop: spacing.small },
  button: { alignSelf: 'flex-end', marginTop: spacing.normal, paddingVertical: 6, paddingHorizontal: 10 },
  buttonText: { color: colors.primary, fontSize: fontSize.normal, fontWeight: 'bold' },
});
