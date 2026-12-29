import AppHeader from '@/components/app-header';
import { SCORING_MODELS } from '@/constants/constant';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MedicalIcon from '../../assets/app/MedicalIcon.png';

export default function ChooseScoringScreen() {
  const router = useRouter();
  const [selectedModel, setSelectedModel] = useState<string>('');

  const handleContinue = () => {
    console.log('selectedModel', selectedModel);

    if (!selectedModel) {
      Alert.alert(
        'Selection Required',
        'Please select a scoring model to proceed with the patient assessment.'
      );
      return;
    }

    router.push({
      pathname: '/patient-demography',
      params: { selectedModel },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* Header Section */}
        <AppHeader
          title="Select Assessment Model"
          subtitle="Choose the scoring protocol that best fits your care setting."
        />

        {/* Content Sheet */}
        <View style={styles.cardSheet}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {SCORING_MODELS.map((model, index) => {
              const isSelected = selectedModel === model.id;

              return (
                <TouchableOpacity
                  key={`model-${model.id}-${index}`}
                  style={[
                    styles.modelCard,
                    isSelected && styles.modelCardSelected,
                  ]}
                  onPress={() => setSelectedModel(model.id)}
                  activeOpacity={0.85}
                >
                  {/* Top Card Header */}
                  <View style={styles.cardHeader}>
                    <View style={styles.titleRow}>
                      <View style={styles.iconBox}>
                        <Image
                          alt="App Logo Icon"
                          source={MedicalIcon}
                        />
                      </View>
                      <Text
                        style={[
                          styles.modelTitle,
                          isSelected && styles.modelTitleSelected,
                        ]}
                      >
                        {model.title}
                      </Text>

                      {/* Badge */}
                      <View
                        style={[
                          styles.badge,
                          isSelected && styles.badgeSelected,
                        ]}
                      >
                        <Text
                          style={[
                            styles.badgeText,
                            isSelected && styles.badgeTextSelected,
                          ]}
                        >
                          {model.badge}
                        </Text>
                      </View>

                    </View>


                    {/* Radio Button */}
                    <View
                      style={[
                        styles.radioOuter,
                        isSelected && styles.radioOuterSelected,
                      ]}
                    >
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </View>

                  {/* Subheading / Description */}
                  <Text style={styles.modelDescription}>
                    {model.description}
                  </Text>

                  {/* View Scoring Criteria Link */}
                  <TouchableOpacity
                    style={styles.criteriaRow}
                    onPress={() => {
                      // Optional: handle clicking criteria link if required
                      console.log('View criteria for:', model.id);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.criteriaText}>View scoring criteria</Text>
                    <Ionicons
                      name="arrow-forward"
                      size={14}
                      color="#233363"
                      style={styles.criteriaIcon}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Action Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[
                styles.continueBtn,
                !selectedModel && styles.continueBtnDisabled,
              ]}
              onPress={handleContinue}
              disabled={!selectedModel}
              activeOpacity={0.85}
            >
              <Text style={[!selectedModel ? styles.continueBtnTextDis : styles.continueBtnText]}>
                Continue to patient details
              </Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                style={!selectedModel ? styles.btnArrowDis : styles.btnArrow}
              />
            </TouchableOpacity>

            {!selectedModel && (
              <Text style={styles.footerSubText}>
                Select a model to continue
              </Text>
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#233363',
  },
  container: {
    flex: 1,
    backgroundColor: '#233363',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 28,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#93A3CE',
    lineHeight: 20,
  },
  cardSheet: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  modelCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#565758',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  modelCardSelected: {
    borderWidth: 2,
    borderColor: '#233363',
    backgroundColor: '#FFFFFF',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modelTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B253D',
  },
  modelTitleSelected: {
    color: '#1B253D',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: '#233363',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#233363',
  },
  badge: {
    backgroundColor: '#E8EDF8',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeSelected: {
    backgroundColor: '#E8EDF8',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2B3B75',
    letterSpacing: 0.5,
  },
  badgeTextSelected: {
    color: '#233363',
  },
  modelDescription: {
    fontSize: 13.5,
    color: '#596882',
    lineHeight: 20,
    marginBottom: 16,
    paddingLeft: 55,
  },
  criteriaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  criteriaText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#233363',
    paddingLeft: 55,
  },
  criteriaIcon: {
    marginLeft: 6,
  },
  footer: {
    paddingVertical: 40,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  continueBtn: {
    width: '100%',
    backgroundColor: '#233363',
    borderRadius: 16,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#233363',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  continueBtnDisabled: {
    backgroundColor: '#DFE5F0',
    shadowOpacity: 0,
    elevation: 0,
  },
  continueBtnTextDis: {
    color: '#8694AA',
    fontSize: 16,
    fontWeight: '700',
  },
  continueBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  btnArrow: {
    marginLeft: 8,
    color: '#FFFFFF',
  },
  btnArrowDis: {
    marginLeft: 8,
    color: '#8694AA',
  },
  footerSubText: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 12,
    fontWeight: '500',
  },
});