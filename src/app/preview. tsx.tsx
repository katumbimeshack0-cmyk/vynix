 import React, { useState } from 'react';
 import { useRouter } from 'expo-router';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
    Alert,
  StyleSheet,
  StatusBar, 
    Modal,
  Pressable,
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false); 
 const [shareVisible, setShareVisible] = useState(false); 
 const [likeCount, setLikeCount] = useState(0);
 const [commentVisible, setCommentVisible] = useState(false);
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

{/* TOP NAVIGATION */}
<View style={styles.topNavigation}>
  <Text style={styles.activeTab}>For You</Text>
  <Text style={styles.tab}>Following</Text>
  <Text style={styles.tab}>Trending</Text>
  <Text style={styles.searchIcon}>⌕</Text>
</View>

       

       {/* CREATOR PROFILE */}
<View style={styles.creatorRow}>
  <View style={styles.profilePicture}>
    <Text style={styles.profileInitial}>V</Text>
    <View style={styles.addStory}>
      <Text style={styles.plus}>+</Text>
    </View>
  </View>

  <Text style={styles.creatorName}>@vynix_creator</Text>
</View>
 {/* VYNIX VIDEO FEED */}
<View style={styles.videoCard}>

  <View style={styles.videoPlaceholder}>
    <Text style={styles.playIcon}>▶</Text>
    <Text style={styles.videoLabel}>
      Your world starts here.
    </Text>
  </View>

  <View style={styles.videoInfo}>
    <Text style={styles.creator}>@vynix_creator</Text>
    <Text style={styles.caption}>
      Welcome to VYNIX! Discover amazing creators.
    </Text>
  </View>

  {/* RIGHT ACTION COLUMN */}
  <View style={styles.actionColumn}>
<TouchableOpacity onPress={() => {
  setLiked(!liked);
  setLikeCount(liked ? Math.max(0, likeCount - 1) : likeCount + 1);
}}>
  <Text style={[
    styles.action,
    { color: liked ? '#22C55E' : '#FFFFFF' }
  ]}>
    {liked ? '♥' : '♡'}
  </Text>
</TouchableOpacity>

<Text style={styles.actionLabel}>Like</Text>
<Text style={styles.actionLabel}>{likeCount}</Text>
   <TouchableOpacity onPress={() => setCommentVisible(true)}>
  <Text style={styles.action}>▢</Text>
  <Text style={styles.actionLabel}>Comment</Text>
</TouchableOpacity>

    <TouchableOpacity onPress={() => setFavorited(!favorited)}>
  <Text style={[
    styles.action,
    { color: favorited ? '#EC4899' : '#FFFFFF' }
  ]}>
    {favorited ? '★' : '☆'}
  </Text>
</TouchableOpacity>

<Text style={styles.actionLabel}>Favourite</Text>

   <TouchableOpacity onPress={() => setShareVisible(true)}>
  <Text style={styles.action}>↗</Text>
</TouchableOpacity>
<Text style={styles.actionLabel}>Share</Text>

</View>

</View>

</ScrollView>
{/* SHARE MENU */}
<Modal
  visible={shareVisible}
  transparent={true}
  animationType="slide"
  onRequestClose={() => setShareVisible(false)}
>
  <View style={styles.shareOverlay}>
    <Pressable
  style={StyleSheet.absoluteFill}
  onPress={() => setShareVisible(false)}
/>
    <View style={styles.shareSheet}>
      <Text style={styles.shareTitle}>Share Video</Text>

      <TouchableOpacity onPress={() => {
  setShareVisible(false);
  alert('Video reposted successfully!');
}}>
  <Text style={styles.shareOption}>🔁 Repost</Text>
</TouchableOpacity>

     <TouchableOpacity onPress={() => {
  Alert.alert(
    'Delete video?',
    'Are you sure you want to delete this video?',
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setShareVisible(false);
          Alert.alert(
            'Coming soon',
            'Video deletion will be connected to your creator account.'
          );
        },
      },
    ]
  );
}}>
  <Text style={styles.shareOption}>🗑 Delete</Text>
</TouchableOpacity>

     <TouchableOpacity onPress={() => {
  setShareVisible(false);
  alert('Video download will be available soon!');
}}>
  <Text style={styles.shareOption}>⬇ Download</Text>
</TouchableOpacity>

     <TouchableOpacity onPress={() => {
  setShareVisible(false);
  Alert.alert(
    'Re-edit video',
    'The VYNIX video editor is coming soon!'
  );
}}>
  <Text style={styles.shareOption}>✏ Re-edit</Text>
</TouchableOpacity>

      <TouchableOpacity onPress={() => {
  setShareVisible(false);
  Share.share({
    message: 'Check out this video on VYNIX!'
  });
}}>
  <Text style={styles.shareOption}>WhatsApp</Text>
</TouchableOpacity>

      <TouchableOpacity onPress={() => setShareVisible(false)}>
        <Text style={styles.shareClose}>Close</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
{/* COMMENT MENU */}
<Modal
  visible={commentVisible}
  transparent={true}
  animationType="slide"
  onRequestClose={() => setCommentVisible(false)}
>
  <View style={styles.shareOverlay}>
    <Pressable
      style={StyleSheet.absoluteFill}
      onPress={() => setCommentVisible(false)}
    />

    <View style={styles.shareSheet}>
      <Text style={styles.shareTitle}>Comments</Text>

      <Text style={styles.shareOption}>
        Comments will appear here soon.
      </Text>

      <TouchableOpacity onPress={() => setCommentVisible(false)}>
        <Text style={styles.shareClose}>Close</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
{/* BOTTOM NAVIGATION */}
<View style={styles.bottomNav}>
  <Text style={styles.activeNav}>⌂ Home</Text>
  <Text style={styles.navItem}>⌕ Discover</Text>
 <TouchableOpacity
  style={styles.createButton}
  onPress={() => router.push('/create')}
>
  <Text style={{ color: '#FFFFFF', fontSize: 28 }}>＋</Text>
</TouchableOpacity>
  <Text style={styles.navItem}>♡ Alerts</Text>
  <Text style={styles.navItem}>◉ Profile</Text>
</View>

</View>
);
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: '#0A0A0A',
}, creatorRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginHorizontal: 15,
  marginTop: 0,
  marginBottom: 5,
},
profilePicture: {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: '#7C3AED',
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 2,
  borderColor: '#EC4899',
},

profileInitial: {
  color: '#FFFFFF',
  fontSize: 22,
  fontWeight: 'bold',
},

addStory: {
  position: 'absolute',
  bottom: -3,
  right: -5,
  width: 19,
  height: 19,
  borderRadius: 10,
  backgroundColor: '#EC4899',
  justifyContent: 'center',
  alignItems: 'center',
},

plus: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: 'bold',
},

creatorName: {
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: 'bold',
  marginLeft: 12,},
videoInfo: {
  position: 'absolute',
  bottom: 20,
  left: 15,
  width: '68%',
  zIndex: 2,
},
actionColumn: {
  position: 'absolute',
  right: 12,
  bottom: 65,
  alignItems: 'center',
  justifyContent: 'center',
},

actionLabel: {
  color: '#FFFFFF',
  fontSize: 11,
  fontWeight: '600',
  marginBottom: 12,
  textShadowColor: '#000000',
  textShadowOffset: { width: 1, height: 1 },
  textShadowRadius: 2,
},

fanTip: {
  color: '#FFFFFF',
  backgroundColor: '#7C3AED',
  fontSize: 12,
  fontWeight: 'bold',
  paddingHorizontal: 12,
  paddingVertical: 9,
  borderRadius: 20,
  marginTop: 8,
  borderWidth: 1,
  borderColor: '#EC4899',
  overflow: 'hidden',
},topNavigation: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  paddingHorizontal: 12,
  paddingTop: 55,
  paddingBottom: 18,
},

activeTab: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: 'bold',
  borderBottomWidth: 2,
  borderBottomColor: '#EC4899',
  paddingBottom: 6,
},

tab: {
  color: '#AAAAAA',
  fontSize: 15,
},

searchIcon: {
  color: '#FFFFFF',
  fontSize: 27,
},

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  logo: {
    color: '#7C3AED',
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 4,
  },

  pink: {
    color: '#EC4899',
  },

  notification: {
    backgroundColor: '#1C1C1F',
    padding: 10,
    borderRadius: 25,
  },

  notificationText: {
    color: '#EC4899',
    fontSize: 23,
  },

  tagline: {
    color: '#AAAAAA',
    marginLeft: 20,
    marginTop: 5,
    marginBottom: 25,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 15,
  },

  story: {
    alignItems: 'center',
    marginLeft: 16,
    marginBottom: 25,
  },

  storyCircle: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: '#1C1C1F',
    borderWidth: 2,
    borderColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
  },

  storyIcon: {
    fontSize: 25,
    color: '#FFFFFF',
  },

  storyText: {
    color: '#AAAAAA',
    fontSize: 11,
    marginTop: 7,
  },

  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 20,
  },

  following: {
    color: '#AAAAAA',
    fontSize: 14,
  },

 videoCard: {
  flex: 1,
  backgroundColor: '#0A0A0A',
  marginHorizontal: 0,
  borderRadius: 0,
  overflow: 'hidden',
  minHeight: 550,
},

  videoPlaceholder: {
height: 550,
    backgroundColor: '#15121C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  playIcon: {
    color: '#EC4899',
    fontSize: 45,
  },

  videoLabel: {
    color: '#FFFFFF',
    marginTop: 15,
    fontSize: 16,
  },

  creator: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    margin: 12,
  },

  caption: {
    color: '#AAAAAA',
    marginHorizontal: 12,
    marginBottom: 15,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },

 action: {
  color: '#FFFFFF',
  fontSize: 28,
  fontWeight: 'bold',
  marginBottom: 2,
  textShadowColor: '#000000',
  textShadowOffset: { width: 1, height: 1 },
  textShadowRadius: 3,
},

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1C1C1F',
    paddingVertical: 15,
  },
  shareOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.65)',
  justifyContent: 'flex-end',
},

shareSheet: {
  backgroundColor: '#1C1C1F',
  padding: 25,
  borderTopLeftRadius: 22,
  borderTopRightRadius: 22,
  borderTopWidth: 2,
  borderTopColor: '#7C3AED',
},

shareTitle: {
  color: '#FFFFFF',
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 20,
},

shareOption: {
  color: '#FFFFFF',
  fontSize: 16,
  paddingVertical: 15,
  borderBottomWidth: 1,
  borderBottomColor: '#333333',
},

shareClose: {
  color: '#EC4899',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
  paddingTop: 20,
},

  activeNav: {
    color: '#7C3AED',
    fontWeight: 'bold',
    fontSize: 12,
  },

  navItem: {
    color: '#AAAAAA',
    fontSize: 12,
  },

  createButton: {
    backgroundColor: '#EC4899',
    color: '#FFFFFF',
    fontSize: 25,
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 10,
  },
});