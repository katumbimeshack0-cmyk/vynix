import React, { useEffect, useRef, useState } from 'react';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import Slider from '@react-native-community/slider';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

export default function CreateScreen() {
  const router = useRouter();
  const { width: windowWidth } = useWindowDimensions();
  const previewPlayer = useAudioPlayer(require('../../assets/audio/vynix_original_preview.wav'));
  const previewStatus = useAudioPlayerStatus(previewPlayer);
  const afroPlayer = useAudioPlayer(require('../../assets/audio/vynix_afrobeats_original_64s.wav'));
  const afroStatus = useAudioPlayerStatus(afroPlayer);
  const chillPlayer = useAudioPlayer(require('../../assets/audio/vynix_chill_atmosphere_original_64s.wav'));
  const chillStatus = useAudioPlayerStatus(chillPlayer);
  const creativePlayer = useAudioPlayer(require('../../assets/audio/vynix_creative_energy_original_64s.wav'));
  const creativeStatus = useAudioPlayerStatus(creativePlayer);
  const trendingPlayer = useAudioPlayer(require('../../assets/audio/vynix_trending_beats_original_64s.wav'));
  const trendingStatus = useAudioPlayerStatus(trendingPlayer);
const insets = useSafeAreaInsets();
  const cameraRef = useRef<CameraView>(null);

  const [cameraPermission, requestCameraPermission] =
    useCameraPermissions();

  const [microphonePermission, requestMicrophonePermission] =
    useMicrophonePermissions();

  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [flash, setFlash] = useState<'off' | 'on'>('off');

  const [cameraReady, setCameraReady] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const [cameraError, setCameraError] = useState('');
  // VYNIX FILTERS
const [showFiltersModal, setShowFiltersModal] = useState(false);
const [selectedFilter, setSelectedFilter] = useState('Original');
const [selectedFilterCategory, setSelectedFilterCategory] =
  useState('Trending');

const [filterIntensity, setFilterIntensity] = useState(75);

const filterCarousel = [
  'Original', 'Golden Hour', 'Cinematic', 'Dreamy', 'Retro', 'Noir',
  'Soft Glow', 'Radiance', 'Natural', 'Fresh Face', 'Warm Glow',
  'Portrait', 'Studio', 'Soft Focus', 'Classic', 'Pastel', 'Clean',
  'Vintage Film', 'Moody', 'Old Film', 'Sepia',
];
const filterCarouselRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  // VYNIX SOUND LIBRARY
  const [showSoundModal, setShowSoundModal] = useState(false);
  const [selectedSound, setSelectedSound] = useState('');
  const [favoriteSounds, setFavoriteSounds] = useState<string[]>([]);

  // LOAD SAVED VYNIX FAVOURITE SOUNDS
  useEffect(() => {
    const loadFavoriteSounds = async () => {
      try {
        const saved = await AsyncStorage.getItem('vynix_favorite_sounds_v1');

        if (saved) {
          const parsed = JSON.parse(saved);

          if (Array.isArray(parsed)) {
            setFavoriteSounds(
              parsed.filter((item): item is string => typeof item === 'string')
            );
          }
        }
      } catch (error) {
        console.warn('Could not load favourite sounds:', error);
      }
    };

    loadFavoriteSounds();
  }, []);
  // SAVE OR REMOVE A FAVOURITE SOUND
  const toggleFavoriteSound = async (soundTitle: string) => {
    const updatedFavorites = favoriteSounds.includes(soundTitle)
      ? favoriteSounds.filter(item => item !== soundTitle)
      : [...favoriteSounds, soundTitle];

    setFavoriteSounds(updatedFavorites);

    try {
      await AsyncStorage.setItem(
        'vynix_favorite_sounds_v1',
        JSON.stringify(updatedFavorites)
      );
    } catch (error) {
      console.warn('Could not save favourite sounds:', error);
    }
  };
  const [soundSearch, setSoundSearch] = useState('');
  const [selectedSoundCategory, setSelectedSoundCategory] =
    useState('Trending');
  const [selectedCommercialGenre, setSelectedCommercialGenre] = useState('Afrobeats');
      // ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬
  // VYNIX RECORDING TIMER
  // ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬

  const [showTimerModal, setShowTimerModal] = useState(false);

  const [selectedCountdown, setSelectedCountdown] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState(60);

  const [countdownActive, setCountdownActive] = useState(false);
  const [countdownValue, setCountdownValue] = useState(0);
    // PRODUCT TAGGING
  const [showProductModal, setShowProductModal] = useState(false);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productDetails, setProductDetails] = useState('');
  const [productId, setProductId] = useState('');
  const [productTagged, setProductTagged] = useState(false);

  const recordingRef = useRef(false);
  const countdownCancelRef = useRef(false);
    // RECORDING TIME COUNTER
  useEffect(() => {
    if (!recording) return;

    const interval = setInterval(() => {
      setRecordingTime(previous => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [recording]);
    // CAMERA AND MICROPHONE PERMISSIONS
  const enableCamera = async () => {
    try {
      const cameraResult = await requestCameraPermission();
      const microphoneResult = await requestMicrophonePermission();

      if (!cameraResult.granted || !microphoneResult.granted) {
        Alert.alert(
          'Permissions required',
          'VYNIX needs camera and microphone access to record videos. Please enable both permissions.'
        );
      }
    } catch {
      Alert.alert(
        'Permission error',
        'Unable to request camera permissions. Please try again.'
      );
    }
  };

    // SWITCH CAMERA
  const switchCamera = () => {
    setFacing(previous =>
      previous === 'back' ? 'front' : 'back'
    );
  };

  // TOGGLE FLASH
  const toggleFlash = () => {
    setFlash(previous =>
      previous === 'off' ? 'on' : 'off'
    );
  };

  // FORMAT RECORDING TIME
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
  };
    // START RECORDING
  const startRecording = async () => {
    if (!cameraRef.current || !cameraReady || countdownActive) return;

    if (!microphonePermission?.granted) {
      Alert.alert(
        'Microphone permission',
        'Please enable microphone access before recording.'
      );
      return;
    }

    try {
      countdownCancelRef.current = false;

      // COUNTDOWN
      if (selectedCountdown > 0) {
        setCountdownActive(true);

        for (
          let remaining = selectedCountdown;
          remaining > 0;
          remaining--
        ) {
          setCountdownValue(remaining);

          await new Promise(resolve =>
            setTimeout(resolve, 1000)
          );

          if (countdownCancelRef.current) {
            setCountdownActive(false);
            setCountdownValue(0);
            return;
          }
        }

        setCountdownActive(false);
        setCountdownValue(0);
      }

      if (!cameraRef.current || !cameraReady) return;

      // START CAMERA RECORDING
      recordingRef.current = true;
      setRecording(true);
      setRecordingTime(0);

      const result =
        selectedDuration > 0
          ? await cameraRef.current.recordAsync({
              maxDuration: selectedDuration,
            })
          : await cameraRef.current.recordAsync();

      recordingRef.current = false;
      setRecording(false);

      if (result?.uri) {
        router.push({
          pathname: '/preview',
          params: {
            uri: result.uri,
            type: 'video',
            filterName: selectedFilter,
            soundTitle: selectedSound,
            ...(productTagged
              ? {
                  productName: productName.trim(),
                  productPrice: productPrice.trim(),
                  productDetails: productDetails.trim(),
                  productId,
                }
              : {}),
          },
        });
      }
    } catch {
      recordingRef.current = false;
      setRecording(false);
      setCountdownActive(false);
      setCountdownValue(0);

      Alert.alert(
        'Recording failed',
        'Please try recording your video again.'
      );
    }
  };

  

     
  // STOP RECORDING
  const stopRecording = () => {
    if (!recordingRef.current) return;

    cameraRef.current?.stopRecording();
  };
    // CANCEL RECORDING COUNTDOWN
  const cancelCountdown = () => {
    if (!countdownActive) return;

    countdownCancelRef.current = true;
  };

  // GALLERY VIDEO
  const pickVideo = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Gallery permission',
          'Please allow VYNIX to access your videos.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['videos'],
        allowsEditing: false,
        quality: 1,
      });

      if (!result.canceled && result.assets?.[0]) {
        router.push({
          pathname: '/preview',
         params: {
  uri: result.assets[0].uri,
  type: 'video',
  filterName: selectedFilter,
  soundTitle: selectedSound,
  ...(productTagged
    ? {
        productName: productName.trim(),
        productPrice: productPrice.trim(),
        productDetails: productDetails.trim(),
        productId,
      }
    : {}),
},
        });
      }
    } catch {
      Alert.alert('Gallery error', 'Unable to open your gallery.');
    }
  };

  // GALLERY PHOTO
  const pickPhoto = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Gallery permission',
          'Please allow VYNIX to access your photos.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 1,
      });

      if (!result.canceled && result.assets?.[0]) {
        router.push({
          pathname: '/preview',
         params: {
  uri: result.assets[0].uri,
  type: 'image',
  filterName: selectedFilter,
  soundTitle: selectedSound,
  ...(productTagged
    ? {
        productName: productName.trim(),
        productPrice: productPrice.trim(),
        productDetails: productDetails.trim(),
        productId,
      }
    : {}),
},
        });
      }
    } catch {
      Alert.alert('Gallery error', 'Unable to open your photos.');
    }
  };

  // PERMISSION LOADING
  if (!cameraPermission || !microphonePermission) {
    return (
      <View style={styles.permissionScreen}>
        <ActivityIndicator size="large" color="#EC4899" />
        <Text style={styles.permissionText}>
          Preparing VYNIX Studio...
        </Text>
      </View>
    );
  }

  // PERMISSION SCREEN
  if (!cameraPermission.granted || !microphonePermission.granted) {
    return (
      <View style={styles.permissionScreen}>
        <StatusBar barStyle="light-content" />

       <Ionicons name="camera-outline" size={54} color="#EC4899" />

        <Text style={styles.permissionTitle}>
          Create with VYNIX
        </Text>

        <Text style={styles.permissionText}>
          Allow camera and microphone access to record
          your videos.
        </Text>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={enableCamera}
        >
          <Text style={styles.permissionButtonText}>
            Enable Camera
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 24 }}
        >
          <Text style={styles.cancelText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      {/* LIVE CAMERA */}
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        flash={flash}
        mode="video"
        mute={false}
        onCameraReady={() => setCameraReady(true)}
        onMountError={(event) => {
          setCameraError(event.message);
        }}
      />

      {/* CAMERA ERROR */}
      {!!cameraError && (
        <View style={styles.errorOverlay}>
          <Text style={styles.errorText}>
            Camera unavailable: {cameraError}
          </Text>
        </View>
      )}
            {/* VYNIX RECORDING COUNTDOWN */}
      {countdownActive && (
        <View
          style={{
            position: 'absolute',
            top: '35%',
            left: 0,
            right: 0,
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 20,
          }}
        >
          <Text
            style={{
              fontSize: 104,
              fontWeight: '800',
              color: '#EC4899',
              textAlign: 'center',
              textShadowColor: 'rgba(0,0,0,0.35)',
              textShadowOffset: { width: 0, height: 3 },
              textShadowRadius: 8,
            }}
          >
            {countdownValue}
          </Text>

          <Text
            style={{
              marginTop: 4,
              fontSize: 16,
              fontWeight: '700',
              color: '#FFFFFF',
              letterSpacing: 2,
            }}
          >
            GET READY
          </Text>

          <Text
            style={{
              marginTop: 12,
              fontSize: 13,
              color: '#FFFFFF',
            }}
          >
            Tap Create to cancel
          </Text>
        </View>
      )}

      {/* VIDEO PROGRESS BAR */}
<View style={styles.progressContainer}>
  <View
    style={[
      styles.progressFill,
      {
        width: `${
  selectedDuration > 0
    ? Math.min((recordingTime / selectedDuration) * 100, 100)
    : 0
}%`,
      },
    ]}
  />
</View>

{/* TOP CONTROLS */}
<View style={styles.topBar}>
  <TouchableOpacity
    style={styles.topButton}
    onPress={() => router.back()}
  >
    <Ionicons name="arrow-back" size={25} color="#FFFFFF" />
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.soundButton}
  onPress={() => setShowSoundModal(true)}
  >
    <Ionicons name="musical-notes" size={19} color="#FFFFFF" />
    <Text style={styles.soundText}>Add sound</Text>
  </TouchableOpacity>

  <View style={styles.timerDisplay}>
    {recording && (
      <>
        <View style={styles.recordingDot} />
        <Text style={styles.recordingText}>
          {formatTime(recordingTime)}
        </Text>
      </>
    )}
  </View>
</View>

      

    
       {/* RIGHT CAMERA TOOLBAR */}
<View style={styles.rightToolbar}>

  <TouchableOpacity
    style={styles.toolButton}
    onPress={switchCamera}
    disabled={recording}
  >
    <Ionicons name="camera-reverse-outline" size={27} color="#FFFFFF" />
    <Text style={styles.toolLabel}>Flip</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.toolButton}
   onPress={() => setShowTimerModal(true)}
disabled={recording || countdownActive}
  >
    <Ionicons name="timer-outline" size={27} color="#FFFFFF" />
    <Text style={styles.toolLabel}>Timer</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.toolButton}
    onPress={toggleFlash}
  >
    <Ionicons
      name={flash === 'on' ? 'flash' : 'flash-off'}
      size={27}
      color={flash === 'on' ? '#EC4899' : '#FFFFFF'}
    />
    <Text style={styles.toolLabel}>Flash</Text>
  </TouchableOpacity>

  <TouchableOpacity
  style={styles.toolButton}
  onPress={() =>
    Alert.alert(
      'Microphone',
      'Microphone controls are coming next.'
    )
  }
>
  <Ionicons name="mic-outline" size={27} color="#FFFFFF" />
  <Text style={styles.toolLabel}>Mic</Text>
</TouchableOpacity>

</View>

                 {/* VYNIX CREATE CONTROLS */}
      <View style={[styles.createControls, { bottom: 24 + insets.bottom }]}>
        <View style={styles.snapFilterRow}>
          {!recording && !countdownActive ? (
            <ScrollView
              ref={filterCarouselRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              decelerationRate="fast"
              snapToInterval={80}
              snapToAlignment="start"
              disableIntervalMomentum
              contentContainerStyle={[
                styles.snapFilterContent,
                { paddingHorizontal: Math.max(0, (windowWidth - 98) / 2) },
              ]}
              onMomentumScrollEnd={(event) => {
                const index = Math.round(event.nativeEvent.contentOffset.x / 80);
                const filter = filterCarousel.slice(0, 15)[index];
                if (filter) setSelectedFilter(filter);
              }}
            >
              {filterCarousel.slice(0, 15).map((filter, index) => {
                const previews = [
                  '#F2C6A0', '#D9B8A8', '#B8C6E8',
                  '#E8C7D8', '#A8B9A5', '#777777',
                  '#F5D6C5', '#E8B8C8', '#C5D8C5',
                  '#F0C9A0', '#D7BCE8', '#B8C9D9',
                  '#D8C0A8', '#E8D6B8', '#C6B6A8',
                ];

                const selected = selectedFilter === filter;

                return (
                  <TouchableOpacity
                    key={filter}
                    activeOpacity={0.9}
                    style={[
                      styles.snapFilterCircle,
                      selected && styles.snapFilterSelected,
                    ]}
                    onPress={() => {
                      if (selected) {
                        startRecording();
                        return;
                      }

                      setSelectedFilter(filter);

                      filterCarouselRef.current?.scrollTo({
                        x: index * 80,
                        animated: true,
                      });
                    }}
                  >
                    <View
                      style={[
                        styles.snapFilterPreview,
                        { backgroundColor: previews[index] },
                      ]}
                    >
                      {selected && (
                        <Ionicons name="add" size={34} color="#FFFFFF" />
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          ) : (
            <View style={styles.snapRecordingRow}>
              <TouchableOpacity
                style={[
                  styles.createButton,
                  recording && styles.recordingCreateButton,
                  !cameraReady && styles.disabledRecord,
                ]}
                onPress={countdownActive ? cancelCountdown : stopRecording}
                disabled={!cameraReady}
              >
                <Ionicons
                  name={countdownActive ? 'close' : 'stop'}
                  size={30}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>
          )}
        </View>

        <Text style={styles.createLabel}>
          {countdownActive ? 'Cancel' : recording ? 'Stop' : 'Create'}
        </Text>

        <View style={styles.mediaPickerRow}>
          <TouchableOpacity
            style={styles.mediaPickerButton}
            onPress={pickPhoto}
            disabled={recording}
          >
            <Ionicons name="image-outline" size={22} color="#FFFFFF" />
            <Text style={styles.mediaPickerLabel}>Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.mediaPickerButton}
            onPress={pickVideo}
            disabled={recording}
          >
            <Ionicons name="videocam-outline" size={22} color="#FFFFFF" />
            <Text style={styles.mediaPickerLabel}>Video</Text>
          </TouchableOpacity>
        </View>
      </View>



    

      {/* CAMERA READY */}
      {!cameraReady && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#EC4899" />
          <Text style={styles.loadingText}>
            Starting camera...
          </Text>
        </View>
      )}
      
      {/* VYNIX FILTERS MODAL */}
      <Modal
        visible={showFiltersModal}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setShowFiltersModal(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.65)',
          }}
        >
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderTopLeftRadius: 26,
              borderTopRightRadius: 26,
              paddingHorizontal: 20,
              paddingTop: 22,
              paddingBottom: 24 + insets.bottom,
            }}
          >
            {/* HEADER */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 22,
              }}
            >
              <Text style={{ fontSize: 22, fontWeight: '800', color: '#111111' }}>
                Filters
              </Text>

              <TouchableOpacity onPress={() => setShowFiltersModal(false)}>
                <Ionicons name="close" size={27} color="#111111" />
              </TouchableOpacity>
            </View>

            {/* CATEGORIES */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9, marginBottom: 22 }}>
              {['Trending', 'Beauty', 'Portrait', 'Aesthetic', 'Film', 'Vintage'].map(
                (category) => (
                  <TouchableOpacity
                    key={category}
                    onPress={() => setSelectedFilterCategory(category)}
                    style={{
                      paddingVertical: 9,
                      paddingHorizontal: 14,
                      borderRadius: 20,
                      backgroundColor:
                        selectedFilterCategory === category ? '#EC4899' : '#F1F1F3',
                    }}
                  >
                    <Text
                      style={{
                        color: selectedFilterCategory === category ? '#FFFFFF' : '#444444',
                        fontWeight: '600',
                        fontSize: 13,
                      }}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ),
              )}
            </View>

            {/* FILTER PRESETS */}
            <Text style={{ fontSize: 15, fontWeight: '700', color: '#222222', marginBottom: 13 }}>
              Choose your look
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {(selectedFilterCategory === 'Beauty'
                ? ['Original', 'Soft Glow', 'Radiance', 'Natural', 'Fresh Face', 'Warm Glow']
                : selectedFilterCategory === 'Portrait'
                  ? ['Original', 'Portrait', 'Studio', 'Soft Focus', 'Classic']
                  : selectedFilterCategory === 'Aesthetic'
                    ? ['Original', 'Dreamy', 'Golden Hour', 'Pastel', 'Clean']
                    : selectedFilterCategory === 'Film'
                      ? ['Original', 'Cinematic', 'Noir', 'Vintage Film', 'Moody']
                      : selectedFilterCategory === 'Vintage'
                        ? ['Original', 'Retro', 'Old Film', 'Sepia', 'Classic']
                        : ['Original', 'Golden Hour', 'Cinematic', 'Dreamy', 'Retro', 'Noir']
              ).map((filter) => (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  style={{
                    width: '30%',
                    minHeight: 88,
                    borderRadius: 16,
                    borderWidth: selectedFilter === filter ? 2 : 1,
                    borderColor: selectedFilter === filter ? '#EC4899' : '#E5E5E7',
                    backgroundColor: selectedFilter === filter ? '#FCE7F3' : '#F8F8F9',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 7,
                  }}
                >
                  <View
                    style={{
                      width: 46,
                      height: 36,
                      borderRadius: 9,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor:
                        filter === 'Noir' ? '#E5E5E7' :
                        filter === 'Vintage Film' || filter === 'Old Film' || filter === 'Sepia' ? '#F5E6D3' :
                        filter === 'Golden Hour' || filter === 'Warm Glow' ? '#FFF0D6' :
                        filter === 'Dreamy' || filter === 'Soft Glow' ? '#FCE7F3' :
                        filter === 'Natural' || filter === 'Fresh Face' ? '#E5F5EC' :
                        filter === 'Pastel' ? '#F3E8FF' :
                        '#F1F1F3',
                    }}
                  >
                    <Ionicons
                      name={
                        filter === 'Original' ? 'image-outline' :
                        filter === 'Soft Glow' ? 'sunny-outline' :
                        filter === 'Radiance' ? 'sparkles-outline' :
                        filter === 'Natural' ? 'leaf-outline' :
                        filter === 'Fresh Face' ? 'water-outline' :
                        filter === 'Warm Glow' ? 'flame-outline' :
                        filter === 'Portrait' ? 'person-outline' :
                        filter === 'Studio' ? 'aperture-outline' :
                        filter === 'Soft Focus' ? 'eye-outline' :
                        filter === 'Classic' ? 'camera-outline' :
                        filter === 'Dreamy' ? 'moon-outline' :
                        filter === 'Golden Hour' ? 'sunny-outline' :
                        filter === 'Pastel' ? 'color-palette-outline' :
                        filter === 'Clean' ? 'water-outline' :
                        filter === 'Cinematic' ? 'film-outline' :
                        filter === 'Noir' ? 'contrast-outline' :
                        filter === 'Vintage Film' ? 'videocam-outline' :
                        filter === 'Moody' ? 'cloud-outline' :
                        filter === 'Retro' ? 'hourglass-outline' :
                        filter === 'Old Film' ? 'film-outline' :
                        'color-filter-outline'
                      }
                      size={20}
                      color={selectedFilter === filter ? '#EC4899' : '#555555'}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '600',
                      color: '#222222',
                      textAlign: 'center',
                      marginTop: 6,
                    }}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* INTENSITY */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 23,
                marginBottom: 18,
              }}
            >
              <View>
                <Text style={{ fontSize: 15, fontWeight: '700', color: '#222222' }}>
                  Filter intensity
                </Text>
                <Text style={{ fontSize: 12, color: '#888888', marginTop: 4 }}>
                  Adjust the strength of your look
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
                <TouchableOpacity
                  onPress={() => setFilterIntensity(Math.max(0, filterIntensity - 10))}
                >
                  <Ionicons name="remove-circle-outline" size={27} color="#EC4899" />
                </TouchableOpacity>

                <Text style={{ fontSize: 15, fontWeight: '700', color: '#222222' }}>
                  {filterIntensity}%
                </Text>

                <TouchableOpacity
                  onPress={() => setFilterIntensity(Math.min(100, filterIntensity + 10))}
                >
                  <Ionicons name="add-circle-outline" size={27} color="#EC4899" />
                </TouchableOpacity>
              </View>
            </View>

            {/* INTENSITY SLIDER */}
            <View style={{ marginBottom: 22, paddingHorizontal: 2 }}>
              <Slider
                style={{ width: '100%', height: 38 }}
                minimumValue={0}
                maximumValue={100}
                step={1}
                value={filterIntensity}
                onValueChange={setFilterIntensity}
                minimumTrackTintColor="#EC4899"
                maximumTrackTintColor="#E5E5E7"
                thumbTintColor="#EC4899"
              />
            </View>
            {/* ACTIONS */}
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={() => {
                  setSelectedFilter('Original');
                  setFilterIntensity(75);
                }}
                style={{
                  flex: 1,
                  paddingVertical: 15,
                  borderRadius: 13,
                  backgroundColor: '#F1F1F3',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: '#333333', fontWeight: '700' }}>Reset</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowFiltersModal(false)}
                style={{
                  flex: 2,
                  paddingVertical: 15,
                  borderRadius: 13,
                  backgroundColor: '#EC4899',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>Apply Filter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* VYNIX RECORDING TIMER */}
      <Modal
        visible={showTimerModal}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setShowTimerModal(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.35)',
          }}
        >
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderTopLeftRadius: 26,
              borderTopRightRadius: 26,
              paddingHorizontal: 22,
              paddingTop: 25,
              paddingBottom: 24 + insets.bottom,
            }}
          >
            {/* HEADER */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 25,
              }}
            >
              <View>
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: '800',
                    color: '#000000',
                  }}
                >
                  Recording timer
                </Text>

                <Text
                  style={{
                    fontSize: 13,
                    color: '#888888',
                    marginTop: 5,
                  }}
                >
                  Set up your next recording
                </Text>
              </View>

              <TouchableOpacity onPress={() => setShowTimerModal(false)}>
                <Ionicons name="close" size={26} color="#000000" />
              </TouchableOpacity>
            </View>

            {/* COUNTDOWN */}
            <Text
              style={{
                fontSize: 15,
                fontWeight: '700',
                color: '#000000',
                marginBottom: 13,
              }}
            >
              Countdown
            </Text>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              {[
                { label: 'Off', value: 0 },
                { label: '3 sec', value: 3 },
                { label: '10 sec', value: 10 },
              ].map(option => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setSelectedCountdown(option.value)}
                  style={{
                    flex: 1,
                    paddingVertical: 15,
                    borderRadius: 12,
                    alignItems: 'center',
                    backgroundColor:
                      selectedCountdown === option.value
                        ? '#FCE7F3'
                        : '#F6F6F7',
                    borderWidth: 1,
                    borderColor:
                      selectedCountdown === option.value
                        ? '#EC4899'
                        : '#EEEEEE',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '700',
                      color:
                        selectedCountdown === option.value
                          ? '#EC4899'
                          : '#333333',
                    }}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* RECORDING DURATION */}
            <Text
              style={{
                fontSize: 15,
                fontWeight: '700',
                color: '#000000',
                marginTop: 27,
                marginBottom: 13,
              }}
            >
              Recording duration
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {[
                { label: '15 seconds', value: 15 },
                { label: '60 seconds', value: 60 },
                { label: '3 minutes', value: 180 },
                { label: 'Unlimited', value: 0 },
              ].map(option => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setSelectedDuration(option.value)}
                  style={{
                    width: '48%',
                    paddingVertical: 16,
                    borderRadius: 12,
                    alignItems: 'center',
                    backgroundColor:
                      selectedDuration === option.value
                        ? '#FCE7F3'
                        : '#F6F6F7',
                    borderWidth: 1,
                    borderColor:
                      selectedDuration === option.value
                        ? '#EC4899'
                        : '#EEEEEE',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '700',
                      color:
                        selectedDuration === option.value
                          ? '#EC4899'
                          : '#333333',
                    }}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* SAVE SETTINGS */}
            <TouchableOpacity
              onPress={() => setShowTimerModal(false)}
              style={{
                backgroundColor: '#EC4899',
                paddingVertical: 16,
                borderRadius: 13,
                alignItems: 'center',
                marginTop: 28,
              }}
            >
              <Text
                style={{
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: '800',
                }}
              >
                Save settings
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* VYNIX SOUND LIBRARY */}
      <Modal
        visible={showSoundModal}
        animationType="slide"
        presentationStyle="fullScreen"
        statusBarTranslucent
        onRequestClose={() => setShowSoundModal(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 12,
          }}
        >
          {/* HEADER */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 20,
              paddingBottom: 20,
            }}
          >
            <TouchableOpacity
              onPress={() => setShowSoundModal(false)}
              style={{ padding: 5, marginRight: 16 }}
            >
              <Ionicons name="arrow-back" size={25} color="#000000" />
            </TouchableOpacity>

            <Text
              style={{
                flex: 1,
                fontSize: 22,
                fontWeight: '800',
                color: '#000000',
              }}
            >
              Add sound
            </Text>

            <TouchableOpacity
              onPress={() => setSelectedSoundCategory('Favourites')}
              style={{ padding: 5 }}
            >
              <Ionicons name="bookmark-outline" size={23} color="#EC4899" />
            </TouchableOpacity>
          </View>

          {/* SEARCH */}
          <View
            style={{
              marginHorizontal: 20,
              height: 48,
              borderRadius: 12,
              backgroundColor: '#F4F4F5',
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 14,
              marginBottom: 20,
            }}
          >
            <Ionicons name="search" size={20} color="#777777" />

            <TextInput
              value={soundSearch}
              onChangeText={setSoundSearch}
              placeholder="Search songs, artists and sounds"
              placeholderTextColor="#999999"
              style={{
                flex: 1,
                marginLeft: 10,
                fontSize: 14,
                color: '#000000',
              }}
            />

            {soundSearch.length > 0 && (
              <TouchableOpacity onPress={() => setSoundSearch('')}>
                <Ionicons name="close-circle" size={19} color="#999999" />
              </TouchableOpacity>
            )}
          </View>

          {/* SOUND CATEGORIES */}
          <View
            style={{
              flexDirection: 'row',
              paddingHorizontal: 20,
              gap: 20,

              borderBottomWidth: 1,
              borderBottomColor: '#EEEEEE',
              paddingBottom: 14,
            }}
          >
            {[
  'Trending',
  'Recommended',
  'Commercial',
].map(category => (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedSoundCategory(category)}
                style={{
                  paddingBottom: 5,
                  borderBottomWidth:
                    selectedSoundCategory === category ? 2 : 0,
                  borderBottomColor: '#EC4899',
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight:
                      selectedSoundCategory === category ? '800' : '500',
                    color:
                      selectedSoundCategory === category
                        ? '#EC4899'
                        : '#777777',
                  }}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* FEATURED SECTION */}
          <View style={{ paddingHorizontal: 20, paddingTop: 22 }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '800',
                color: '#000000',
                marginBottom: 5,
              }}
            >
              {selectedSoundCategory === 'Commercial'
                ? 'Commercial Music'
                : selectedSoundCategory === 'Original Sounds'
                  ? 'Original Creator Sounds'
                  : selectedSoundCategory === 'Sound Effects'
                    ? 'Sound Effects'
                    : 'Discover Sounds'}
            </Text>

            <Text style={{ fontSize: 12, color: '#888888' }}>
              {selectedSoundCategory === 'Commercial'
                ? 'Explore professionally licensed music for your videos.'
                : selectedSoundCategory === 'Original Sounds'
                  ? 'Discover original sounds shared by VYNIX creators.'
                  : selectedSoundCategory === 'Sound Effects'
                    ? 'Find effects to bring your videos to life.'
                    : 'Find the perfect sound for your next creation.'}
            </Text>
          </View>


          {selectedSoundCategory === 'Commercial' && (
            <View style={{ paddingHorizontal: 20, paddingTop: 22 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '800',
                color: '#000000',
                marginBottom: 12,
              }}>
                Browse by genre
              </Text>

              <View style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 9,
              }}>
                {[
                  'Afrobeats',
                  'Amapiano',
                  'Hip-hop',
                  'R&B',
                  'Gospel',
                  'Pop',
                  'International',
                ].map(genre => (
                  <TouchableOpacity
                    key={genre}
                    onPress={() => setSelectedCommercialGenre(genre)}
                    style={{
                      paddingHorizontal: 15,
                      paddingVertical: 9,
                      borderRadius: 20,
                      borderWidth: 1,
                      borderColor: selectedCommercialGenre === genre
                        ? '#EC4899'
                        : '#EEEEEE',
                      backgroundColor: selectedCommercialGenre === genre
                        ? '#FCE7F3'
                        : '#FFFFFF',
                    }}
                  >
                    <Text style={{
                      fontSize: 12,
                      fontWeight: '700',
                      color: selectedCommercialGenre === genre
                        ? '#EC4899'
                        : '#555555',
                    }}>
                      {genre}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
          {selectedSoundCategory === 'Commercial' && (
            <View style={{
              marginHorizontal: 20,
              marginTop: 22,
              padding: 18,
              borderRadius: 16,
              backgroundColor: '#FFF7FB',
              borderWidth: 1,
              borderColor: '#FCE7F3',
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 10,
              }}>
                <Ionicons name="musical-notes" size={22} color="#EC4899" />
                <Text style={{
                  marginLeft: 9,
                  fontSize: 16,
                  fontWeight: '800',
                  color: '#000000',
                }}>
                  {selectedCommercialGenre} Music
                </Text>
              </View>

              <Text style={{
                fontSize: 13,
                lineHeight: 20,
                color: '#666666',
              }}>
                Professional commercial tracks for your videos are coming soon. VYNIX will make music available here once the required usage rights are confirmed.
              </Text>

              <View style={{
                alignSelf: 'flex-start',
                marginTop: 14,
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: 20,
                backgroundColor: '#FCE7F3',
              }}>
                <Text style={{
                  fontSize: 11,
                  fontWeight: '800',
                  color: '#EC4899',
                }}>
                  COMING SOON
                </Text>
              </View>
            </View>
          )}
          {/* SOUND COLLECTION */}
          <View style={{ paddingHorizontal: 20, paddingTop: 20, display: selectedSoundCategory === 'Commercial' ? 'none' : 'flex' }}>
            {[
              {
                title: 'Original audio',
                artist: 'VYNIX Creators',
                duration: '0:30',
                icon: 'musical-notes',
              },
              {
                title: 'Trending beats',
                artist: 'VYNIX Music',
                duration: '0:30',
                icon: 'radio',
              },
              {
                title: 'Afro vibes',
                artist: 'VYNIX Music',
                duration: '1:04',
                icon: 'disc',
              },
              {
                title: 'Chill atmosphere',
                artist: 'VYNIX Music',
                duration: '1:04',
                icon: 'headset',
              },
              {
                title: 'Creative energy',
                artist: 'VYNIX Music',
                duration: '1:04',
                icon: 'musical-note',
              },
            ]
             .filter(sound =>
  ['Trending', 'Recommended', 'Favourites'].includes(selectedSoundCategory) &&
  (selectedSoundCategory !== 'Favourites' ||
    favoriteSounds.includes(sound.title)) &&
  `${sound.title} ${sound.artist}`
    .toLowerCase()
    .includes(soundSearch.toLowerCase())
)
              .map((sound, index) => (
                <TouchableOpacity
                  key={sound.title}
                  onPress={() => setSelectedSound(sound.title)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 13,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0F0F0',
                  }}
                >
                  {/* SOUND COVER */}
                  <View
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 10,
                      backgroundColor: '#FCE7F3',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Ionicons
                      name={sound.icon as any}
                      size={25}
                      color="#EC4899"
                    />
                  </View>

                  {/* SOUND DETAILS */}
                  <View style={{ flex: 1, marginLeft: 13 }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: '700',
                        color: '#000000',
                      }}
                    >
                      {sound.title}
                    </Text>

                    <Text
                      style={{
                        fontSize: 12,
                        color: '#888888',
                        marginTop: 5,
                      }}
                    >
                      {sound.artist} Â· {sound.duration}
                    </Text>
                  </View>

                    {/* SOUND PREVIEW */}
                    {['Original audio', 'Trending beats', 'Afro vibes', 'Chill atmosphere', 'Creative energy'].includes(sound.title) ? (
                      <TouchableOpacity
                        onPress={() => {
                          const isAfro = sound.title === 'Afro vibes';
                          const isChill = sound.title === 'Chill atmosphere';
                          const isCreative = sound.title === 'Creative energy';
                            const isTrending = sound.title === 'Trending beats';

                          const activePlayer = isTrending
                              ? trendingPlayer
                              : isCreative
                            ? creativePlayer
                            : isChill
                              ? chillPlayer
                              : isAfro
                                ? afroPlayer
                                : previewPlayer;

                          const isPlaying = isTrending
                              ? trendingStatus.playing
                              : isCreative
                            ? creativeStatus.playing
                            : isChill
                              ? chillStatus.playing
                              : isAfro
                                ? afroStatus.playing
                                : previewStatus.playing;

                          if (isPlaying) {
                            activePlayer.pause();
                          } else {
                            previewPlayer.pause();
                            afroPlayer.pause();
                            chillPlayer.pause();
                            creativePlayer.pause();
                              trendingPlayer.pause();
                            activePlayer.seekTo(0);
                            activePlayer.play();
                          }
                        }}
                        style={{alignItems:'center',justifyContent:'center',width:38,marginRight:5}}
                      >
                        <Ionicons
                          name={(
                            sound.title === 'Trending beats'
                                ? trendingStatus.playing
                                : sound.title === 'Creative energy'
                                  ? creativeStatus.playing
                              : sound.title === 'Chill atmosphere'
                                ? chillStatus.playing
                                : sound.title === 'Afro vibes'
                                  ? afroStatus.playing
                                  : previewStatus.playing
                          ) ? 'pause-circle' : 'play-circle-outline'}
                          size={27}
                          color="#EC4899"
                        />
                        <Text style={{fontSize:9,color:'#888888'}}>
                          {(
                            sound.title === 'Trending beats'
                                ? trendingStatus.playing
                                : sound.title === 'Creative energy'
                                  ? creativeStatus.playing
                              : sound.title === 'Chill atmosphere'
                                ? chillStatus.playing
                                : sound.title === 'Afro vibes'
                                  ? afroStatus.playing
                                  : previewStatus.playing
                          ) ? 'Pause' : 'Preview'}
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={{alignItems:'center',justifyContent:'center',width:38,marginRight:5}}>
                        <Ionicons name="play-circle-outline" size={27} color="#CCCCCC" />
                        <Text style={{fontSize:9,color:'#888888'}}>Soon</Text>
                      </View>
                    )}
                    {/* SELECT SOUND */}
                  <TouchableOpacity
                    onPress={() => setSelectedSound(sound.title)}
                    style={{
                      borderWidth: 1,
                      borderColor:
                        selectedSound === sound.title
                          ? '#EC4899'
                          : '#EEEEEE',
                      backgroundColor:
                        selectedSound === sound.title
                          ? '#FCE7F3'
                          : '#FFFFFF',
                      borderRadius: 20,
                      paddingHorizontal: 15,
                      paddingVertical: 8,
                    }}
                  >
                    <Text
                      style={{
                        color: '#EC4899',
                        fontWeight: '700',
                        fontSize: 12,
                      }}
                    >
                      {selectedSound === sound.title ? 'Selected' : 'Select'}
                    </Text>
                  </TouchableOpacity>
                  {/* FAVOURITE SOUND */}
                  <TouchableOpacity
                    onPress={() => toggleFavoriteSound(sound.title)}
                    style={{ padding: 9, marginLeft: 5 }}
                  >
                    <Ionicons
                      name={favoriteSounds.includes(sound.title) ? 'heart' : 'heart-outline'}
                      size={21}
                      color={favoriteSounds.includes(sound.title) ? '#EC4899' : '#888888'}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
          </View>

          {/* EMPTY SOUND RESULT */}
          {(() => {
            const hasVisibleSounds = [
              'Original audio',
              'Trending beats',
              'Afro vibes',
              'Chill atmosphere',
              'Creative energy',
            ].some(title => {
              const isFavorite = favoriteSounds.includes(title);
             const matchesCategory =
  ['Trending', 'Recommended', 'Favourites'].includes(selectedSoundCategory) &&
  (selectedSoundCategory !== 'Favourites' || isFavorite);
              return matchesCategory &&
                `${title} ${
                  title === 'Original audio' ? 'VYNIX Creators' : 'VYNIX Music'
                }`
                  .toLowerCase()
                  .includes(soundSearch.toLowerCase());
            });

            return !hasVisibleSounds ? (
              <View style={{ alignItems: 'center', padding: 30 }}>
                <Ionicons
                  name={
                    selectedSoundCategory === 'Favourites' && soundSearch.length === 0
                      ? 'heart-outline'
                      : 'search-outline'
                  }
                  size={30}
                  color="#BBBBBB"
                />
                <Text style={{ color: '#888888', marginTop: 10 }}>
                 {selectedSoundCategory === 'Favourites' && soundSearch.length === 0
  ? 'No favourite sounds yet.'
  : selectedSoundCategory === 'Commercial'
    ? 'Commercial music will be available here soon.'
    : selectedSoundCategory === 'Original Sounds'
      ? 'Creator-uploaded original sounds will appear here.'
      : selectedSoundCategory === 'Sound Effects'
        ? 'Sound effects will be available here soon.'
        : 'No matching sounds found.'}
                </Text>
              </View>
            ) : null;
          })()}
          {/* BOTTOM ACTION */}
          <View
            style={{
              marginTop: 'auto',
              paddingHorizontal: 20,
              paddingTop: 15,
              borderTopWidth: 1,
              borderTopColor: '#EEEEEE',
            }}
          >
            <TouchableOpacity
              disabled={!selectedSound}
              onPress={() => setShowSoundModal(false)}
              style={{
                height: 50,
                borderRadius: 12,
                backgroundColor: selectedSound ? '#EC4899' : '#F3B6D1',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: '800',
                }}
              >
                Use sound
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* VYNIX PRODUCT TAG MODAL */}
      <Modal
        visible={showProductModal}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setShowProductModal(false)}
      >
        <KeyboardAvoidingView
          style={styles.productModalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View
            style={[
              styles.productModalCard,
              {
                paddingTop: 24 + insets.top,
                paddingBottom: 24 + insets.bottom,
              },
            ]}
          >
            <View style={styles.productModalHeader}>
              <View>
                <Text style={styles.productModalTitle}>
                  Tag a product
                </Text>
                <Text style={styles.productModalSubtitle}>
                  Add a product to your VYNIX video.
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => setShowProductModal(false)}
              >
                <Ionicons name="close" size={26} color="#222222" />
              </TouchableOpacity>
            </View>

            <Text style={styles.productInputLabel}>Product name</Text>
            <TextInput
              style={styles.productInput}
              placeholder="Enter product name"
              placeholderTextColor="#999999"
              value={productName}
              onChangeText={setProductName}
              maxLength={80}
            />

            <Text style={styles.productInputLabel}>Selling price (KSh)</Text>
            <TextInput
              style={styles.productInput}
              placeholder="e.g. 1500"
              placeholderTextColor="#999999"
              value={productPrice}
              onChangeText={setProductPrice}
              keyboardType="decimal-pad"
              maxLength={12}
            />

            <Text style={styles.productInputLabel}>
              Product details (optional)
            </Text>
            <TextInput
              style={[styles.productInput, styles.productDetailsInput]}
              placeholder="Describe your product"
              placeholderTextColor="#999999"
              value={productDetails}
              onChangeText={setProductDetails}
              multiline
              maxLength={250}
            />

            <TouchableOpacity
              style={styles.productSaveButton}
              onPress={() => {
                const price = Number(productPrice);

                if (!productName.trim()) {
                  Alert.alert('Product name required');
                  return;
                }

                if (
                  !productPrice.trim() ||
                  !Number.isFinite(price) ||
                  price <= 0
                ) {
                  Alert.alert('Enter a valid product price');
                  return;
                }

              setProductId(`vynix_${Date.now()}`);
setProductTagged(true);
setShowProductModal(false);
              }}
            >
              <Text style={styles.productSaveButtonText}>
                Save product tag
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.productCancelButton}
              onPress={() => setShowProductModal(false)}
            >
              <Text style={styles.productCancelButtonText}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
    productCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1C1C1F',
    borderRadius: 14,
    padding: 15,
    marginHorizontal: 18,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#333333',
  },

  productIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#2A1B28',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  productInfo: {
    flex: 1,
  },

  productLabel: {
    color: '#EC4899',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 5,
  },

  productName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  productPrice: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },

  productDetails: {
    color: '#AAAAAA',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
    productModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },

  productModalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 22,
  },

  productModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  productModalTitle: {
    color: '#111111',
    fontSize: 23,
    fontWeight: '800',
  },

  productModalSubtitle: {
    color: '#777777',
    fontSize: 13,
    marginTop: 5,
  },

  productInputLabel: {
    color: '#222222',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },

  productInput: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 15,
    color: '#111111',
    fontSize: 15,
    marginBottom: 20,
    backgroundColor: '#FAFAFA',
  },

  productDetailsInput: {
    height: 95,
    paddingTop: 14,
    textAlignVertical: 'top',
  },

  productSaveButton: {
    height: 54,
    backgroundColor: '#EC4899',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },

  productSaveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  productCancelButton: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  productCancelButtonText: {
    color: '#555555',
    fontSize: 14,
    fontWeight: '700',
  },

   createControls: {
  position: 'absolute',
  bottom: 24,
  left: 15,
  right: 15,
  zIndex: 6,
},

  filterCarouselScroll: {
    maxHeight: 76,
    marginBottom: 16,
  },

  filterCarouselContent: {
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 8,
  },

  filterCircleButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  activeFilterCircle: {
    borderWidth: 3,
    borderColor: '#EC4899',
  },

  filterCirclePreview: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },

  mainActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  sideAction: {
    width: 85,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  actionLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  createAction: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  createButton: {
    width: 68,
    height: 68,
    borderRadius: 36,
    backgroundColor: '#EC4899',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  recordingCreateButton: {
    backgroundColor: '#FF3040',
  },

  createLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 6,
  },

 mediaPickerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 18,
  paddingHorizontal: 28,
},

  mediaPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  mediaPickerLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

    progressContainer: {
    position: 'absolute',
    top: 42,
    left: 18,
    right: 18,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderRadius: 5,
    overflow: 'hidden',
    zIndex: 10,
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#EC4899',
  },

  soundButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  soundText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

 timerDisplay: {
  position: 'absolute',
  right: 0,
  width: 65,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
},

  permissionScreen: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  permissionTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 25,
  },

  permissionText: {
    color: '#AAAAAA',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 22,
  },

  permissionButton: {
    backgroundColor: '#EC4899',
    paddingHorizontal: 38,
    paddingVertical: 16,
    borderRadius: 30,
    marginTop: 30,
  },

  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  cancelText: {
    color: '#AAAAAA',
    fontSize: 14,
  },

 topBar: {
  position: 'absolute',
  top: 48,
  left: 15,
  right: 15,
  height: 45,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 5,
},
 topButton: {
  position: 'absolute',
  left: 0,
  width: 45,
  height: 45,
  borderRadius: 25,
  backgroundColor: 'rgba(0,0,0,0.35)',
  alignItems: 'center',
  justifyContent: 'center',
},
  topCenter: {
    alignItems: 'center',
  },

  brand: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 3,
  },

  studio: {
    color: '#EC4899',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 3,
  },

  recordingIndicator: {
    position: 'absolute',
    top: 110,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 5,
  },

  recordingDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#FF3040',
    marginRight: 8,
  },

  recordingText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },

 rightToolbar: {
  position: 'absolute',
  right: 14,
  top: '25%',
  alignItems: 'center',
  gap: 22,
  zIndex: 5,
},
  toolButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 48,
  },

  toolLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 5,
    textShadowColor: '#000000',
    textShadowRadius: 5,
  },

 
  

 
  

 

  disabledRecord: {
    opacity: 0.4,
  },

 loadingOverlay: {
  ...StyleSheet.absoluteFill,
  backgroundColor: 'rgba(0,0,0,0.45)',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10,
},
  loadingText: {
    color: '#FFFFFF',
    marginTop: 12,
    fontSize: 13,
  },

  errorOverlay: {
    position: 'absolute',
    top: '45%',
    left: 25,
    right: 25,
    padding: 20,
    backgroundColor: '#300000',
    borderRadius: 12,
    zIndex: 20,
  },

  errorText: {
    color: '#FFFFFF',
    textAlign: 'center',
  },

  snapFilterRow: {
    width: '100%',
    height: 76,
    justifyContent: 'center',
    overflow: 'visible',
  },

  snapFilterContent: {
    alignItems: 'center',
  },

  snapRecordingRow: {
    width: '100%',
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
  },

  snapFilterCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  snapFilterSelected: {
    borderWidth: 3,
    borderColor: '#EC4899',
  },

  snapFilterPreview: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

