import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  CameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from 'expo-camera';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Facing = 'front' | 'back';

export default function GoLiveScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [cameraPermission, requestCameraPermission] =
    useCameraPermissions();

  const [microphonePermission, requestMicrophonePermission] =
    useMicrophonePermissions();

  const [facing, setFacing] = useState<Facing>('front');
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);

  const [liveTitle, setLiveTitle] = useState('My VYNIX Live');
  const [publicLive, setPublicLive] = useState(true);
  const [allowComments, setAllowComments] = useState(true);

  const [requestingPermissions, setRequestingPermissions] =
    useState(false);

  const enableCamera = async () => {
    try {
      setRequestingPermissions(true);

      let cameraGranted = cameraPermission?.granted ?? false;

      if (!cameraGranted) {
        const result = await requestCameraPermission();
        cameraGranted = result.granted;
      }

      if (!cameraGranted) {
        Alert.alert(
          'Camera permission required',
          'Allow camera access in your device settings to use VYNIX Live.',
        );
        return;
      }

      if (!microphonePermission?.granted) {
        const result = await requestMicrophonePermission();

        if (!result.granted) {
          Alert.alert(
            'Microphone permission',
            'Camera preview is available, but microphone access is required before broadcasting.',
          );
        }
      }
    } catch {
      Alert.alert(
        'Permission error',
        'We could not request the required permissions. Please try again.',
      );
    } finally {
      setRequestingPermissions(false);
    }
  };

  const switchCamera = () => {
    setCameraReady(false);
    setCameraError(false);

    setFacing(current =>
      current === 'front' ? 'back' : 'front',
    );
  };

  const handleStartLive = () => {
    if (!cameraPermission?.granted) {
      Alert.alert(
        'Camera unavailable',
        'Enable camera permission before continuing.',
      );
      return;
    }

    if (!microphonePermission?.granted) {
      Alert.alert(
        'Microphone permission required',
        'Enable microphone permission before starting a live session.',
      );
      return;
    }

    Alert.alert(
      'Streaming not connected',
      'Your camera studio is ready, but live broadcasting still requires the VYNIX streaming service. No broadcast has started.',
      [{ text: 'OK' }],
    );
  };

  const hasCameraAccess = cameraPermission?.granted === true;

  return (
    <View style={styles.container}>
      <StatusBar
        hidden={false}
        barStyle="light-content"
      />

      {hasCameraAccess && !cameraError ? (
        <CameraView
          style={StyleSheet.absoluteFill}
          facing={facing}
          mode="video"
          onCameraReady={() => setCameraReady(true)}
          onMountError={() => {
            setCameraReady(false);
            setCameraError(true);
          }}
        />
      ) : (
        <View style={styles.cameraPlaceholder} />
      )}

      {hasCameraAccess && !cameraReady && !cameraError && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingIndicator} />
          <Text style={styles.loadingText}>
            Preparing camera...
          </Text>
        </View>
      )}

      {cameraError && (
        <View style={styles.errorOverlay}>
          <Ionicons
            name="camera-outline"
            size={42}
            color="#FFFFFF"
          />

          <Text style={styles.errorTitle}>
            Camera unavailable
          </Text>

          <Text style={styles.errorDescription}>
            We could not start your camera. Check your permissions
            and try again.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setCameraError(false);
              setCameraReady(false);
            }}
          >
            <Text style={styles.retryButtonText}>
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!hasCameraAccess && (
        <View
          style={[
            styles.permissionOverlay,
            {
              paddingTop: insets.top + 20,
              paddingBottom: insets.bottom + 20,
            },
          ]}
        >
          <View style={styles.permissionIcon}>
            <Ionicons
              name="videocam-outline"
              size={38}
              color="#EC4899"
            />
          </View>

          <Text style={styles.permissionTitle}>
            Set up your camera
          </Text>

          <Text style={styles.permissionDescription}>
            VYNIX needs camera and microphone access to prepare
            your live studio.
          </Text>

          <TouchableOpacity
            style={styles.permissionButton}
            onPress={enableCamera}
            disabled={requestingPermissions}
          >
            <Text style={styles.permissionButtonText}>
              {requestingPermissions
                ? 'Requesting permissions...'
                : 'Enable Camera & Microphone'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.goBackButton}
          >
            <Text style={styles.goBackText}>
              Go Back
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {hasCameraAccess && (
        <KeyboardAvoidingView
          style={styles.overlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View
            style={[
              styles.topBar,
              { paddingTop: insets.top + 12 },
            ]}
          >
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => router.back()}
            >
              <Ionicons
                name="close"
                size={25}
                color="#FFFFFF"
              />
            </TouchableOpacity>

            <View style={styles.topTitleContainer}>
              <Text style={styles.topTitle}>
                VYNIX LIVE STUDIO
              </Text>

              <Text style={styles.topSubtitle}>
                PREPARE YOUR SESSION
              </Text>
            </View>

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() =>
                Alert.alert(
                  'Live Studio',
                  'Streaming settings will be available when the VYNIX live service is connected.',
                )
              }
            >
              <Ionicons
                name="settings-outline"
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

          {cameraReady && (
            <View style={styles.previewBadge}>
              <View style={styles.previewDot} />

              <Text style={styles.previewBadgeText}>
                CAMERA PREVIEW
              </Text>
            </View>
          )}

          <View style={styles.cameraActions}>
            <TouchableOpacity
              style={styles.cameraActionButton}
              onPress={switchCamera}
            >
              <Ionicons
                name="camera-reverse-outline"
                size={24}
                color="#FFFFFF"
              />

              <Text style={styles.cameraActionText}>
                Flip
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.bottomPanel,
              { paddingBottom: insets.bottom + 18 },
            ]}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.panelContent}
            >
              <View style={styles.panelHandle} />

              <Text style={styles.sectionTitle}>
                LIVE SESSION DETAILS
              </Text>

              <Text style={styles.inputLabel}>
                Live title
              </Text>

              <TextInput
                style={styles.titleInput}
                value={liveTitle}
                onChangeText={setLiveTitle}
                placeholder="Enter your live title"
                placeholderTextColor="#999999"
                maxLength={60}
                returnKeyType="done"
              />

              <View style={styles.divider} />

              <Text style={styles.sectionTitle}>
                AUDIENCE
              </Text>

              <View style={styles.settingRow}>
                <View style={styles.settingIcon}>
                  <Ionicons
                    name="globe-outline"
                    size={21}
                    color="#7C3AED"
                  />
                </View>

                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>
                    Public
                  </Text>

                  <Text style={styles.settingDescription}>
                    Anyone can discover your live session
                  </Text>
                </View>

                <Switch
                  value={publicLive}
                  onValueChange={setPublicLive}
                  trackColor={{
                    false: '#D1D5DB',
                    true: '#F3B4D2',
                  }}
                  thumbColor={
                    publicLive ? '#EC4899' : '#FFFFFF'
                  }
                />
              </View>

              <View style={styles.divider} />

              <Text style={styles.sectionTitle}>
                INTERACTION
              </Text>

              <View style={styles.settingRow}>
                <View style={styles.settingIcon}>
                  <Ionicons
                    name="chatbubble-outline"
                    size={20}
                    color="#7C3AED"
                  />
                </View>

                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>
                    Allow comments
                  </Text>

                  <Text style={styles.settingDescription}>
                    Let viewers interact during your live
                  </Text>
                </View>

                <Switch
                  value={allowComments}
                  onValueChange={setAllowComments}
                  trackColor={{
                    false: '#D1D5DB',
                    true: '#F3B4D2',
                  }}
                  thumbColor={
                    allowComments ? '#EC4899' : '#FFFFFF'
                  }
                />
              </View>

              <TouchableOpacity
                style={[
                  styles.startButton,
                  !cameraReady && styles.startButtonDisabled,
                ]}
                onPress={handleStartLive}
                disabled={!cameraReady}
              >
                <Ionicons
                  name="radio-outline"
                  size={21}
                  color="#FFFFFF"
                />

                <Text style={styles.startButtonText}>
                  Start Live
                </Text>
              </TouchableOpacity>

              <Text style={styles.footerText}>
                Your camera preview is ready. Broadcasting,
                viewer connections and live chat require the
                VYNIX streaming service.
              </Text>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  cameraPlaceholder: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#101014',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'space-between',
  },
  topBar: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.48)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitleContainer: {
    alignItems: 'center',
  },
  topTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  topSubtitle: {
    color: '#D1D1D1',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
    marginTop: 4,
  },
  previewBadge: {
    position: 'absolute',
    top: 112,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.58)',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
  },
  previewDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#EC4899',
    marginRight: 8,
  },
  previewBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cameraActions: {
    position: 'absolute',
    right: 18,
    top: '35%',
  },
  cameraActionButton: {
    width: 54,
    height: 58,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraActionText: {
    color: '#FFFFFF',
    fontSize: 10,
    marginTop: 3,
    fontWeight: '600',
  },
  bottomPanel: {
    maxHeight: '62%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  panelContent: {
    paddingHorizontal: 21,
    paddingTop: 12,
    paddingBottom: 8,
  },
  panelHandle: {
    width: 38,
    height: 4,
    borderRadius: 3,
    backgroundColor: '#D8D8D8',
    alignSelf: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#777777',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 14,
  },
  inputLabel: {
    color: '#252525',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  titleInput: {
    height: 48,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E7E7E7',
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 13,
    color: '#171717',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 17,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 53,
  },
  settingIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#F5F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  settingTextContainer: {
    flex: 1,
    paddingRight: 8,
  },
  settingTitle: {
    color: '#171717',
    fontSize: 13,
    fontWeight: '700',
  },
  settingDescription: {
    color: '#888888',
    fontSize: 10,
    marginTop: 4,
  },
  startButton: {
    height: 52,
    borderRadius: 13,
    backgroundColor: '#EC4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 23,
  },
  startButtonDisabled: {
    opacity: 0.5,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 9,
  },
  footerText: {
    color: '#999999',
    fontSize: 10,
    lineHeight: 16,
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 8,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#101014',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#EC4899',
    borderTopColor: 'transparent',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 13,
  },
 errorOverlay: {
  ...StyleSheet.absoluteFill,
  backgroundColor: '#101014',
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 35,
},
  errorTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 16,
  },
  errorDescription: {
    color: '#BDBDBD',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 9,
  },
  retryButton: {
    backgroundColor: '#EC4899',
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 11,
    marginTop: 22,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  permissionOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#101014',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  permissionIcon: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: '#24152B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  permissionTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },
  permissionDescription: {
    color: '#BDBDBD',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 25,
  },
  permissionButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#EC4899',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  goBackButton: {
    padding: 15,
    marginTop: 8,
  },
  goBackText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});