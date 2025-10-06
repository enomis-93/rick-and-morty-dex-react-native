import { clearSelectedCharacter, fetchCharacterByIdRequest } from '@/store/slices/charactersSlice';
import { RootState } from '@/store/store';
import {
  Avatar,
  Button,
  Card,
  Layout,
  Spinner,
  Text,
  ThemeType,
  useTheme,
} from '@ui-kitten/components';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';



export default function CharacterDetailScreen() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const { selectedCharacter, loading, error } = useSelector((state: RootState) => state.characters);

  useEffect(() => {
    if (id) {
      dispatch(fetchCharacterByIdRequest(parseInt(id, 10)));
    }

    return () => {
      dispatch(clearSelectedCharacter());
    };
  }, [dispatch, id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Alive':
        return theme['color-success-500'];
      case 'Dead':
        return theme['color-danger-500'];
      default:
        return theme['color-warning-500'];
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  if (loading) {
    return (
      <Layout style={[dynamicStyles(theme).loadingContainer, { paddingTop: insets.top }]}>
        <Spinner size="large" />
        <Text category="h6" style={dynamicStyles(theme).loadingText}>
          Loading character...
        </Text>
      </Layout>
    );
  }

  if (error || !selectedCharacter) {
    return (
      <Layout style={[dynamicStyles(theme).errorContainer, { paddingTop: insets.top }]}>
        <Text category="h6" status="danger">
          {error || 'Character not found'}
        </Text>
        <Button style={dynamicStyles(theme).backButton} onPress={handleGoBack}>
          <Text>Go Back</Text>
        </Button>
      </Layout>
    );
  }

  return (
    <Layout style={[dynamicStyles(theme).container, { paddingTop: insets.top }]}>
        <View style={dynamicStyles(theme).header}>
          <Button
            appearance="ghost"
            accessoryLeft={(props) => <ArrowLeft color={theme['text-basic-color']} {...props} size={24} />}
            onPress={handleGoBack}
          />
        </View>

        <ScrollView contentContainerStyle={dynamicStyles(theme).scrollContainer}>
          <View style={dynamicStyles(theme).characterHeader}>
            <Avatar
              source={{ uri: selectedCharacter.image }}
              size="giant"
              style={dynamicStyles(theme).characterAvatar}
            />
            <Text category="h4" style={dynamicStyles(theme).characterName}>
              {selectedCharacter.name}
            </Text>
            <View style={dynamicStyles(theme).statusContainer}>
              <View
                style={[
                  dynamicStyles(theme).statusDot,
                  { backgroundColor: getStatusColor(selectedCharacter.status) }
                ]}
              />
              <Text category="s1" style={dynamicStyles(theme).statusText}>
                {t('characters_page.status.' + selectedCharacter.status)}
              </Text>
            </View>
          </View>

          <Card style={dynamicStyles(theme).infoCard}>
            <Text category="h6" style={dynamicStyles(theme).cardTitle}>
              {t('character_details_page.information')}
            </Text>

            <View style={dynamicStyles(theme).infoRow}>
              <Users color={theme['color-basic-600']} size={20} />
              <View style={dynamicStyles(theme).infoContent}>
                <Text category="s2">{t('character_details_page.species')}</Text>
                <Text category="p2" appearance="hint">
                  {t('characters_page.species.' + selectedCharacter.species)}
                </Text>
              </View>
            </View>

            <View style={dynamicStyles(theme).infoRow}>
              <Users color={theme['color-basic-600']} size={20} />
              <View style={dynamicStyles(theme).infoContent}>
                <Text category="s2">{t('character_details_page.gender')}</Text>
                <Text category="p2" appearance="hint">
                  {t('characters_page.gender.' + selectedCharacter.gender)}
                </Text>
              </View>
            </View>

            {selectedCharacter.type && (
              <View style={dynamicStyles(theme).infoRow}>
                <Users color={theme['color-basic-600']} size={20} />
                <View style={dynamicStyles(theme).infoContent}>
                  <Text category="s2">{t('character_details_page.type')}</Text>
                  <Text category="p2" appearance="hint">
                    {selectedCharacter.type}
                  </Text>
                </View>
              </View>
            )}
          </Card>

          <Card style={dynamicStyles(theme).infoCard}>
            <Text category="h6" style={dynamicStyles(theme).cardTitle}>
              {t('character_details_page.location_information')}
            </Text>

            <View style={dynamicStyles(theme).infoRow}>
              <MapPin color={theme['color-basic-600']} size={20} />
              <View style={dynamicStyles(theme).infoContent}>
                <Text category="s2">{t('character_details_page.origin')}</Text>
                <Text category="p2" appearance="hint">
                  {selectedCharacter.origin.name}
                </Text>
              </View>
            </View>

            <View style={dynamicStyles(theme).infoRow}>
              <MapPin color={theme['color-basic-600']} size={20} />
              <View style={dynamicStyles(theme).infoContent}>
                <Text category="s2">{t('character_details_page.last_known_location')}</Text>
                <Text category="p2" appearance="hint">
                  {selectedCharacter.location.name}
                </Text>
              </View>
            </View>
          </Card>

          <Card style={dynamicStyles(theme).infoCard}>
            <Text category="h6" style={dynamicStyles(theme).cardTitle}>
              {t('character_details_page.additional_informations')}
            </Text>

            <View style={dynamicStyles(theme).infoRow}>
              <Calendar color={theme['color-basic-600']} size={20} />
              <View style={dynamicStyles(theme).infoContent}>
                <Text category="s2">{t('character_details_page.creation_date')}</Text>
                <Text category="p2" appearance="hint">
                  {new Date(selectedCharacter.created).toLocaleDateString()}
                </Text>
              </View>
            </View>

            <View style={dynamicStyles(theme).infoRow}>
              <Users color={theme['color-basic-600']} size={20} />
              <View style={dynamicStyles(theme).infoContent}>
                <Text category="s2">{t('character_details_page.episodes')}</Text>
                <Text category="p2" appearance="hint">
                  {selectedCharacter.episode.length} {selectedCharacter.episode.length > 1 ? t('character_details_page.episodes_text') : t('character_details_page.single_episode_text')}
                </Text>
              </View>
            </View>
          </Card>
        </ScrollView>
    </Layout>
  );
}

const dynamicStyles = (theme: ThemeType) => StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  backButtonHeader: {
    paddingHorizontal: 8,
  },
  backButton: {
    marginTop: 16,
  },
  scrollContainer: {
    padding: 16,
  },
  characterHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  characterAvatar: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  characterName: {
    textAlign: 'center',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
  },
  infoCard: {
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme['border-basic-color-1'],
    backgroundColor: theme['background-basic-color-2'],
  },
  cardTitle: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
});