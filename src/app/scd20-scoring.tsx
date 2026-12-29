import CustomAlertModal from '@/components/custom-alert-modal';
import { getHbScore, getSeverityScd20Info, SCD20_ROWS } from '@/constants/constant';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SCD20ScoringScreen() {
  const router = useRouter();
  const [scores, setScores] = useState<Record<string, number>>({});
  const [modalVisible, setModalVisible] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalMessage, setModalMessage] = useState({
    title: 'Alert',
    message: 'Please complete all mandatory fields.',
    success: false,
  });

  // State to store 3 inputs per row ID (e.g., { '5': ['15', '25', '9.4'], '4': ['8', '7.5', '9'] })
  const [inputs, setInputs] = useState<Record<string, [string, string, string]>>({
    '5': ['', '', ''],
    '4': ['', '', ''],
  });

  // State for Definition Popup
  const [activeDef, setActiveDef] = useState<{ name: string; definition: string } | null>(null);

  const handleSelectScore = (id: string, score: number) => {
    setScores((prev) => ({ ...prev, [id]: score }));
  };

  const completedCount = Object.keys(scores).length;
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const severity = getSeverityScd20Info(totalScore);

  // Function to update input values and recalculate score
  const handleInputChange = (id: string, index: number, value: string) => {
    // Sanitize input (only allow numbers and decimals)
    const cleanedValue = value.replace(/[^0-9.]/g, '');

    const currentValues = inputs[id] ? [...inputs[id]] : ['', '', ''];
    currentValues[index] = cleanedValue;

    const updatedInputs = { ...inputs, [id]: currentValues as [string, string, string] };
    setInputs(updatedInputs);

    // Calculate average if all 3 numeric inputs are provided
    const val1 = parseFloat(currentValues[0]);
    const val2 = parseFloat(currentValues[1]);
    const val3 = parseFloat(currentValues[2]);

    if (!isNaN(val1) && !isNaN(val2) && !isNaN(val3)) {
      const avg = (val1 + val2 + val3) / 3;
      let calculatedScore = 1;
      calculatedScore = getHbScore(avg);
      setScores((prev) => ({ ...prev, [id]: calculatedScore }));
    } else {
      // Clear auto-calculated score if inputs are incomplete/invalid
      setScores((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  const handleFinalize = () => {
    // 1. Get all rows that require custom numeric inputs dynamically
    const customInputRows = SCD20_ROWS.filter((row) => row.isCustomNumericInput);

    // 2. Loop through each item and check if all 3 input values are valid numbers
    for (const item of customInputRows) {
      const values = inputs[item.id] || ['', '', ''];

      // Check if any of the 3 fields is empty or not a valid number
      const isInvalid = values.some((v) => v === undefined || v.trim() === '' || isNaN(Number(v)));

      if (isInvalid) {
        // Alert.alert(
        //   'Mandatory Inputs Required',
        //   `Please fill all 3 numeric values for "${item.name}".`
        // );
        setOpenModal(true);
        setModalMessage({
          title: 'Mandatory Inputs Required',
          message: `Please fill all 3 numeric values for "${item.name}".`,
          success: false,
        });
        return; // Stop execution if validation fails
      }
    }

    // 3. Check overall evaluation completion
    if (completedCount < SCD20_ROWS.length) {
      // Alert.alert(
      //   'Incomplete Assessment',
      //   `Please evaluate all ${SCD20_ROWS.length} parameters before finalizing (${completedCount}/${SCD20_ROWS.length} completed).`
      // );
       setOpenModal(true);
        setModalMessage({
          title: 'Incomplete Assessment',
          message: `Please evaluate all ${SCD20_ROWS.length} parameters before finalizing (${completedCount}/${SCD20_ROWS.length} completed).`,
          success: false,
        });
      return;
    }

    // Open completion modal if all validations pass
    setModalVisible(true);
  };

  const handleModalClose = () => {
    setOpenModal(false);
  };


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#233363" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>SCD 20 Severity Matrix</Text>
            <Text style={styles.headerSubtitle}>Comprehensive Clinical Protocol</Text>
          </View>
          <View style={styles.badgeTop}>
            <Text style={styles.badgeTopText}>20-PT</Text>
          </View>
        </View>

        {/* Tracker Card */}
        <View style={styles.trackerCard}>
          <View style={styles.trackerRow}>
            <View>
              <Text style={styles.trackerLabel}>COMPLETION</Text>
              <Text style={styles.trackerValue}>{completedCount} / 20 Parameters</Text>
            </View>
            <View style={styles.scoreBox}>
              <Text style={styles.scoreBoxLabel}>TOTAL SCORE</Text>
              <Text style={styles.scoreBoxValue}>{totalScore}</Text>
            </View>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: `${(completedCount / 20) * 100}%` }]} />
          </View>
        </View>

        {/* Matrix Parameter List */} 
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {SCD20_ROWS.map((item) => {
            const selectedScore = scores[item.id];
            
            

            // Calculate average value for displaying
            const itemInputs = inputs[item.id] || ['', '', ''];
            const n1 = parseFloat(itemInputs[0]);
            const n2 = parseFloat(itemInputs[1]);
            // const n3 = parseFloat(itemInputs[2]);
            const hasAvg = !isNaN(n1) && !isNaN(n2); //&& !isNaN(n3);
            const avgVal = hasAvg ? ((n1 + n2) / 2).toFixed(2) : null;

            return (
              <View key={item.id} style={styles.paramCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.categoryBadge}>{item.category}</Text>
                  {selectedScore && (
                    <View style={styles.selectedScoreChip}>
                      <Text style={styles.selectedScoreChipText}>Score: {selectedScore}</Text>
                    </View>
                  )}
                </View>

                {/* Title + Interactive Circle Info Button */}
                <View style={styles.titleRow}>
                  <Text style={styles.paramTitle}>
                    {item.id}. {item.name}
                  </Text>
                  <TouchableOpacity
                    style={styles.infoCircleBtn}
                    activeOpacity={0.6}
                    onPress={() => setActiveDef({ name: item.name, definition: item.definition })}
                  >
                    <Ionicons name="information-circle-outline" size={20} color="#233363" />
                  </TouchableOpacity>
                </View>

                {/* Input fields if custom numeric required */}
                {item.isCustomNumericInput && (
                  <View style={styles.numericContainer}>
                    <Text style={styles.inputSectionLabel}>
                      Enter 3 mandatory values (Hospital / Test readings):
                    </Text>
                    <View style={styles.inputsRow}>
                      {[0, 1, 2].map((idx) => {
                        const subLabel = idx === 2 ? 'Current' : idx + 1;
                        return (
                          <View key={idx} style={styles.inputWrapper}>
                            <Text style={styles.inputLabel}>
                              {item.labelText} {subLabel}
                            </Text>
                            <TextInput
                              style={styles.textInput}
                              keyboardType="numeric"
                              placeholder="0"
                              placeholderTextColor="#94A3B8"
                              value={inputs[item.id]?.[idx] || ''}
                              onChangeText={(val) => handleInputChange(item.id, idx, val)}
                            />
                          </View>
                        )
                      })}
                    </View>

                    {avgVal && (
                      <View style={styles.avgBox}>
                        <Text style={styles.avgBoxText}>
                          Calculated Average: <Text style={styles.avgBoxNumber}>{avgVal}</Text>
                        </Text>
                      </View>
                    )}
                  </View>
                )}

                {/* Score options grid */}
                <View style={styles.optionsGrid}>
                  {item.options.map((opt, optIndex) => {
                    const isSelected = selectedScore === opt.score;
                    return (
                      <TouchableOpacity
                        // key={opt.score}
                        key={`scd20-${item.id}-score-${opt.score}-${optIndex}`}
                        activeOpacity={0.7}
                        style={[styles.optionCard, isSelected && styles.optionCardSelected]}
                        onPress={() => handleSelectScore(item.id, opt.score)}
                      >
                        <View style={[styles.scoreBadge, isSelected && styles.scoreBadgeSelected]}>
                          <Text style={[styles.scoreBadgeText, isSelected && styles.scoreBadgeTextSelected]}>
                            {opt.score}
                          </Text>
                        </View>
                        <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                          {opt.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            );
          })}

          <TouchableOpacity style={styles.finalizeBtn} onPress={handleFinalize} activeOpacity={0.8}>
            <Ionicons name="checkmark-circle-outline" size={22} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={styles.finalizeBtnText}>Finalize Evaluation</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Parameter Definition Popup Modal */}
        <Modal visible={activeDef !== null} transparent animationType="fade">
          <View style={styles.defModalOverlay}>
            <View style={styles.defModalContainer}>
              <View style={styles.defModalIconHeader}>
                <Ionicons name="information-circle" size={32} color="#233363" />
              </View>
              <Text style={styles.defModalTitle}>{activeDef?.name}</Text>
              <Text style={styles.defModalDescription}>{activeDef?.definition}</Text>

              <TouchableOpacity
                style={styles.defCloseBtn}
                activeOpacity={0.8}
                onPress={() => setActiveDef(null)}
              >
                <Text style={styles.defCloseBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Assessment Final Result Modal */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeaderIconContainer}>
                <FontAwesome5 name="stethoscope" size={32} color="#233363" />
              </View>

              <Text style={styles.modalHeading}>SCD-20 Evaluation Complete</Text>
              <Text style={styles.modalSubheading}>Comprehensive Disease Severity & Care Classification</Text>

              <View style={[styles.modalScoreCard, { backgroundColor: severity.bg, borderColor: severity.color }]}>
                <Text style={styles.modalScoreTitle}>CALCULATED SEVERITY SCORE</Text>
                <Text style={[styles.modalScoreNumber, { color: severity.color }]}>
                  {totalScore} <Text style={{ fontSize: 16, color: '#64748B' }}>/ 80</Text>
                </Text>

                <View style={[styles.modalStageBadge, { backgroundColor: severity.color }]}>
                  <Text style={styles.modalStageBadgeText}>
                    {severity.stage} ({severity.range})
                  </Text>
                </View>

                <Text style={styles.modalDescription}>{severity.description}</Text>
              </View>

              <View style={styles.modalButtonContainer}>
                <TouchableOpacity
                  style={styles.aiButton}
                  activeOpacity={0.8}
                  onPress={() => {
                    setModalVisible(false);
                    alert('Navigating to AI Care Pathway...');
                  }}
                >
                  <FontAwesome5 name="robot" size={16} color="#FFF" style={{ marginRight: 8 }} />
                  <Text style={styles.aiButtonText}>AI-Recommended Care Pathway</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.okButton}
                  activeOpacity={0.8}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.okButtonText}>OK</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

      </View>

      {/* Alert Modal */}
      <CustomAlertModal
        visible={openModal}
        title={modalMessage.title}
        message={modalMessage.message}
        confirmText="OK"
        // onConfirm={modalMessage.success ? ScdNavigateHandler : handleModalClose}
        onConfirm={handleModalClose}
        onClose={handleModalClose}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // backgroundColor: '#233363',
  safeArea: { flex: 1, backgroundColor: '#233363' },
  container: { flex: 1, backgroundColor: '#c7d5ff' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#233363' },
  backButton: { marginRight: 12 },
  headerTitleContainer: { flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFF' },
  headerSubtitle: { fontSize: 12, color: '#c7d5ff' },
  badgeTop: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeTopText: { color: '#FFF', fontSize: 11, fontWeight: '700' },

  trackerCard: { backgroundColor: '#FFF', marginHorizontal: 16, marginTop: 8, marginBottom: 12, borderRadius: 16, padding: 16, elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  trackerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  trackerLabel: { fontSize: 11, color: '#64748B', fontWeight: '700' },
  trackerValue: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginTop: 2 },
  scoreBox: { alignItems: 'flex-end' },
  scoreBoxLabel: { fontSize: 10, color: '#64748B', fontWeight: '700' },
  scoreBoxValue: { fontSize: 20, fontWeight: '800', color: '#233363' },
  progressBarBackground: { height: 6, backgroundColor: '#E2E8F0', borderRadius: 3, marginTop: 12, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#233363' },

  scrollContainer: { paddingHorizontal: 16, paddingBottom: 30 },
  paramCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  categoryBadge: { fontSize: 10, color: '#233363', fontWeight: '800', letterSpacing: 0.5 },
  selectedScoreChip: { backgroundColor: '#c7d5ff', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, borderWidth: 1, borderColor: '#233363' },
  selectedScoreChipText: { fontSize: 11, color: '#233363', fontWeight: '700' },

  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  paramTitle: { flex: 1, fontSize: 15, fontWeight: '700', color: '##2B3A72', marginRight: 6 },
  infoCircleBtn: { padding: 4 },

  /* Numeric Input Styles */
  numericContainer: { backgroundColor: '#F8FAFC', borderRadius: 12, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  inputSectionLabel: { fontSize: 12, color: '#475569', fontWeight: '600', marginBottom: 8 },
  inputsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  inputWrapper: { flex: 1 },
  inputLabel: { fontSize: 11, color: '#64748B', marginBottom: 4 },
  textInput: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, fontSize: 14, color: '#0F172A' },
  avgBox: { marginTop: 10, backgroundColor: '#c7d5ff', padding: 8, borderRadius: 8, alignItems: 'center' },
  avgBoxText: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  avgBoxNumber: { fontSize: 14, fontWeight: '800', color: '#233363' },

  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optionCard: { width: '48.5%', backgroundColor: '#F8FAFC', borderWidth: 1.2, borderColor: '#E2E8F0', borderRadius: 12, padding: 10, flexDirection: 'row', alignItems: 'center' },
  optionCardSelected: { backgroundColor: '#e9edff', borderColor: '#233363' },
  scoreBadge: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#E2E8F0', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  scoreBadgeSelected: { backgroundColor: '#233363' },
  scoreBadgeText: { fontSize: 12, fontWeight: '700', color: '#64748B' },
  scoreBadgeTextSelected: { color: '#FFF' },
  optionLabel: { flex: 1, fontSize: 12, color: '#334155', fontWeight: '500' },
  optionLabelSelected: { color: '#233363', fontWeight: '700' },

  finalizeBtn: { backgroundColor: '#233363', borderRadius: 25, height: 52, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10, elevation: 3 },
  finalizeBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },

  // Definition Modal Styles
  defModalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  defModalContainer: { width: '100%', backgroundColor: '#FFF', borderRadius: 20, padding: 20, alignItems: 'center', elevation: 5 },
  defModalIconHeader: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#c7d5ff', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  defModalTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A', textAlign: 'center', marginBottom: 8 },
  defModalDescription: { fontSize: 13, color: '#475569', textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  defCloseBtn: { backgroundColor: '#233363', width: '100%', borderRadius: 12, height: 42, justifyContent: 'center', alignItems: 'center' },
  defCloseBtnText: { color: '#FFF', fontSize: 14, fontWeight: '700' },

  // Result Assessment Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.65)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContainer: { width: '100%', backgroundColor: '#FFF', borderRadius: 24, padding: 22, alignItems: 'center' },
  modalHeaderIconContainer: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#c7d5ff', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  modalHeading: { fontSize: 19, fontWeight: '800', color: '#0F172A', textAlign: 'center' },
  modalSubheading: { fontSize: 12, color: '#64748B', marginTop: 4, textAlign: 'center', marginBottom: 16 },

  modalScoreCard: { width: '100%', borderWidth: 1.5, borderRadius: 16, padding: 16, alignItems: 'center', marginBottom: 20 },
  modalScoreTitle: { fontSize: 11, fontWeight: '800', color: '#475569', letterSpacing: 0.5 },
  modalScoreNumber: { fontSize: 32, fontWeight: '800', marginVertical: 4 },
  modalStageBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginVertical: 6 },
  modalStageBadgeText: { color: '#FFF', fontWeight: '800', fontSize: 13 },
  modalDescription: { fontSize: 12, color: '#334155', textAlign: 'center', marginTop: 8, lineHeight: 18 },

  modalButtonContainer: { width: '100%', gap: 10 },
  aiButton: { backgroundColor: '#233363', borderRadius: 14, height: 48, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  aiButtonText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  okButton: { backgroundColor: '#F1F5F9', borderRadius: 14, height: 44, justifyContent: 'center', alignItems: 'center' },
  okButtonText: { color: '#475569', fontWeight: '700', fontSize: 14 },
});