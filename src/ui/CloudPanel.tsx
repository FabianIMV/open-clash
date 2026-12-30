// ============================================================================
// The cloud copy: how it is going, its code, and how to open it elsewhere.
// ============================================================================

import React, { useState } from 'react';
import { Keyboard, Share, StyleSheet, TextInput, View } from 'react-native';
import { tr } from '../i18n';
import { showCode } from '../storage/cloudSave';
import type { Cloud, CloudState } from '../storage/useCloud';
import { Btn, C, FONT, styles as kit, Txt } from './kit';

const SAYS: Record<CloudState, { text: string; color: string }> = {
  off: { text: 'Your progress is on this phone. Save a copy in the cloud, and take it to any other phone with a code.', color: C.text },
  new: { text: 'Win a match and your copy is made on its own.', color: C.text },
  saving: { text: 'Saving...', color: C.cream },
  saved: { text: 'Saved in the cloud', color: C.green },
  offline: { text: 'No connection: it will be saved later. Nothing is lost.', color: C.cream },
  busy: { text: 'Too many new copies right now. Try again in a while.', color: C.cream },
  unknown: { text: 'This code does not exist any more. Create a new copy.', color: C.red },
};

const TROUBLE = {
  incomplete: 'That is not a whole code: it has 20 letters and numbers.',
  unknown: 'There is no game with that code. Check it letter by letter.',
  offline: 'No connection. Try again in a while.',
  busy: 'No connection. Try again in a while.',
};

export const CloudPanel: React.FC<{ cloud: Cloud; onClose: () => void }> = ({ cloud, onClose }) => {
  const [writing, setWriting] = useState(false);
  const [text, setText] = useState('');
  const [note, setNote] = useState<{ text: string; color: string } | null>(null);
  const [asking, setAsking] = useState(false);

  const openOther = async () => {
    Keyboard.dismiss();
    if (asking) return;
    setAsking(true);
    setNote(SAYS.saving);
    const r = await cloud.use(text);
    setAsking(false);
    if (r !== 'joined') return setNote({ text: TROUBLE[r], color: C.red });
    setNote({ text: 'Both games were joined: you keep the best of each.', color: C.green });
    setText('');
    setWriting(false);
  };
  const says = note ?? SAYS[cloud.state];
  const none = cloud.state === 'off' || cloud.state === 'unknown';

  return (
    // The keyboard takes the lower half of the screen: everything goes on top
    <View style={[kit.cover, styles.shade]}>
      <View style={[kit.panel, styles.box]}>
        <Txt size={11} color={C.gold} style={styles.center}>
          {tr(writing ? 'WRITE THE CODE OF YOUR OTHER PHONE' : 'SAVED IN THE CLOUD')}
        </Txt>
        {writing ? (
          <TextInput
            value={text}
            onChangeText={(t) => {
              setText(t);
              setNote(null);
            }}
            onSubmitEditing={() => void openOther()}
            placeholder="XXXXX-XXXXX-XXXXX-XXXXX"
            placeholderTextColor="#5a62a0"
            accessibilityLabel={tr('WRITE THE CODE OF YOUR OTHER PHONE')}
            autoCapitalize="characters"
            autoCorrect={false}
            autoComplete="off"
            autoFocus
            maxLength={32}
            allowFontScaling={false}
            returnKeyType="done"
            style={styles.input}
          />
        ) : (
          cloud.code &&
          cloud.state !== 'unknown' && (
            <>
              <View style={styles.code}>
                <Txt size={12} color={C.cream} style={styles.center}>
                  {showCode(cloud.code)}
                </Txt>
              </View>
              <Txt size={7} color={C.soft} style={styles.center}>
                {tr('Keep it safe: whoever has it can open your game. On another phone, write it in I HAVE A CODE.')}
              </Txt>
            </>
          )
        )}
        {(!writing || note) && (
          <Txt size={8} color={says.color} style={styles.center}>
            {tr(says.text)}
          </Txt>
        )}
        {writing ? (
          <View style={styles.row}>
            <Btn
              label={tr('BACK')}
              size={8}
              style={styles.half}
              onPress={() => {
                setWriting(false);
                setNote(null);
              }}
            />
            <Btn label={tr('OPEN')} size={8} color={C.gold} dark style={styles.half} onPress={() => void openOther()} />
          </View>
        ) : (
          <>
            <View style={styles.row}>
              {none ? (
                <Btn label={tr('CREATE MY COPY')} size={7} color={C.gold} dark style={styles.half} onPress={() => void cloud.create()} />
              ) : (
                <>
                  {cloud.code && <Btn label={tr('SEND IT TO MYSELF')} size={7} color={C.gold} dark style={styles.half} onPress={() => void Share.share({ message: `${tr('My Open Clash code')}: ${showCode(cloud.code ?? '')}` }).catch(() => {})} />}
                  <Btn
                    label={tr('SYNC NOW')}
                    size={7}
                    style={styles.half}
                    onPress={() => {
                      setNote(null);
                      void cloud.sync();
                    }}
                  />
                </>
              )}
              <Btn
                label={tr('I HAVE A CODE')}
                size={7}
                style={styles.half}
                onPress={() => {
                  setNote(null);
                  setWriting(true);
                }}
              />
            </View>
            <View style={styles.row}>
              {!none && (
                <Btn
                  label={tr('STOP USING IT HERE')}
                  size={7}
                  color="#5a2440"
                  style={styles.half}
                  onPress={() => {
                    cloud.forget();
                    setNote({ text: 'Your progress stays on this phone.', color: C.text });
                  }}
                />
              )}
              <Btn label={tr('BACK')} size={7} style={styles.half} onPress={onClose} />
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shade: { backgroundColor: 'rgba(6, 6, 20, 0.7)', alignItems: 'center', paddingTop: 12 },
  box: { width: '84%', maxWidth: 600, padding: 14, gap: 10 },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', gap: 8 },
  half: { flex: 1, paddingHorizontal: 4 },
  code: { borderWidth: 2, borderColor: C.gold, borderRadius: 5, paddingVertical: 9, backgroundColor: '#191b3a' },
  input: { fontFamily: FONT, fontSize: 12, color: C.cream, textAlign: 'center', borderWidth: 2, borderColor: C.gold, borderRadius: 5, paddingVertical: 10, backgroundColor: '#191b3a' },
});
