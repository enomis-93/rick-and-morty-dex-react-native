import { Character } from '@/interfaces/characters.interfaces';
import { fetchCharactersRequest, setSearchQuery } from '@/store/slices/charactersSlice';
import { RootState } from '@/store/store';
import {
  Avatar,
  Button,
  Card,
  Input,
  Layout,
  Text,
  ThemeType,
  useTheme
} from '@ui-kitten/components';
import { router, type RelativePathString } from 'expo-router';
import { Search } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

export default function CharactersScreen() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();


  const { characters, loading, currentPage, haveMoreResults, error } = useSelector((state: RootState) => state.characters);
  const [localSearchQuery, setLocalSearchQuery] = useState('');

  const CARD_WIDTH = (width - 48) / 2;

  useEffect(() => {
    dispatch(fetchCharactersRequest({ page: 1 }));
  }, [dispatch]);

  const handleSearch = () => {
    dispatch(setSearchQuery(localSearchQuery));
    dispatch(fetchCharactersRequest({ page: 1, name: localSearchQuery }));
  };

  const loadMore = () => {
    console.log('Load more triggered');
    console.log('Current page:', currentPage);
    if (!loading && haveMoreResults) {
      dispatch(fetchCharactersRequest({ page: currentPage + 1, name: localSearchQuery }));
    }
  };

  const handleCharacterPress = (character: Character) => {
    router.push(`/character/${character.id}` as RelativePathString);
  };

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

  const renderCharacterCard = ({ item }: { item: Character }) => (
    <Card
      style={[dynamicStyles(theme).characterCard, { width: CARD_WIDTH }]}
      onPress={() => handleCharacterPress(item)}
    >
      <View style={dynamicStyles(theme).cardContent}>
        <Avatar
          source={{ uri: item.image }}
          size="giant"
          style={dynamicStyles(theme).avatar}
        />
        <Text category="h6" style={dynamicStyles(theme).characterName} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={dynamicStyles(theme).statusContainer}>
          <View
            style={[
              dynamicStyles(theme).statusDot,
              { backgroundColor: getStatusColor(item.status) }
            ]}
          />
          <Text category="c1" appearance="hint">
            {t('characters_page.status.' + item.status)} - {t('characters_page.species.' + item.species)}
          </Text>
        </View>
        <Text category="c2" appearance="hint" numberOfLines={1}>
          {item.location.name}
        </Text>
      </View>
    </Card>
  );

  return (
    <Layout style={[dynamicStyles(theme).container, { paddingTop: insets.top }]}>
        <View style={dynamicStyles(theme).header}>
          <Text category="h4" style={dynamicStyles(theme).title}>
            {t('characters_page.title')}
          </Text>
          <View style={dynamicStyles(theme).searchContainer}>
            <Input
              placeholder={t('characters_page.search_placeholder')}
              value={localSearchQuery}
              onChangeText={setLocalSearchQuery}
              accessoryLeft={(props) => <Search color={theme['text-basic-color']} {...props} size={20} />}
              accessoryRight={() => (
                <Button
                  size="small"
                  onPress={handleSearch}
                  disabled={loading}
                >
                  <Text>{t('characters_page.search_button')}</Text>
                </Button>
              )}
              style={dynamicStyles(theme).searchInput}
              onSubmitEditing={handleSearch}
            />
          </View>
        </View>

        {error ? (
          <Layout style={dynamicStyles(theme).errorContainer}>
            <Text category="h6" status="danger">
              Error: {error}
            </Text>
            <Button
              style={dynamicStyles(theme).retryButton}
              onPress={() => dispatch(fetchCharactersRequest({ page: 1 }))}
            >
              <Text>Retry</Text>
            </Button>
          </Layout>
        ) : (
          <FlatList
            data={characters}
            renderItem={renderCharacterCard}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            contentContainerStyle={dynamicStyles(theme).listContainer}
            columnWrapperStyle={dynamicStyles(theme).row}
            showsVerticalScrollIndicator={false}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
          />
        )}
    </Layout>
  );
}

const dynamicStyles = (theme: ThemeType) => 
  StyleSheet.create({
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
  header: {
    padding: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
  },
  searchContainer: {
    marginBottom: 8,
  },
  searchInput: {
    marginBottom: 8,
  },
  listContainer: {
    padding: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  characterCard: {
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme['border-basic-color-1'],
    backgroundColor: theme['background-basic-color-2'],
  },
  cardContent: {
    alignItems: 'center',
    padding: 8,
  },
  avatar: {
    marginBottom: 8,
  },
  characterName: {
    textAlign: 'center',
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  retryButton: {
    marginTop: 16,
  },
});