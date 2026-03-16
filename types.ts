
export enum PersonaType {
  SAIF = 'SAIF',
  SARA = 'SARA'
}

export enum Country {
  UAE = 'UAE',
  KSA = 'KSA'
}

export enum Language {
  AR = 'ar',
  EN = 'en'
}

export interface Persona {
  id: PersonaType;
  name: string;
  title: string;
  tone: string;
  phrase: string;
  description: string;
  avatar: string;
}

export interface PersonaExtended extends Persona {
  quickTips?: string[];
  starters?: string[];
  titleEn?: string;
  phraseEn?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
  reference?: string;
  feedback?: 'positive' | 'negative';
  isTactical?: boolean;
  isSuspicionTopic?: boolean;
}

export interface BodyLanguageResult {
  nervousnessLevel: number;
  suspiciousSigns: string[];
  recommendationAr: string;
  detailedAnalysisAr: string;
  threatLevel: 'Low' | 'Medium' | 'High';
}

export interface DetailedAnalysisResult {
  metadata: {
    declarationNumber: string;
    declarationDate: string;
    declarationType: string;
    invoiceNumber: string;
    billOfLadingNumber: string;
    exitCertificateNumber?: string;
    tripNumber: string;
    customsBrokerAr: string; 
    intermediaryCompanyAr?: string; 
    isMetadataConsistent: boolean;
    metadataNotesAr: string;
  };
  entities: {
    importerNameAr: string;
    exporterNameAr: string;
    isImporterConsistent: boolean;
    entityNotesAr: string;
  };
  hsCodeAnalysis: {
    declaredCode: string;
    descriptionAr: string;
    suggestedCode: string;
    isConsistentWithDescription: boolean;
    evasionRiskLevel: 'None' | 'Low' | 'Medium' | 'High';
    technicalJustificationAr: string;
  };
  itemizedAnalysis?: {
    itemDescriptionAr: string;
    declaredHsCode: string;
    suggestedHsCode: string;
    isDiscrepancyDetected: boolean;
    evasionRisk: 'None' | 'Low' | 'Medium' | 'High';
    dutyImpactAr: string;
    justificationAr: string;
  }[];
  tripleMatchLogistics: {
    weightDeclaration: string;
    weightInvoice: string;
    weightBill: string;
    weightExitCert?: string;
    isWeightConsistent: boolean;
    quantityDeclaration: string;
    quantityInvoice: string;
    quantityExitCert?: string;
    packageCount: string; 
    isQuantityConsistent: boolean;
    valueDeclaration: string;
    valueInvoice: string;
    isValueConsistent: boolean;
    discrepancyDetailsAr: string;
  };
  originAndRoute: {
    originDeclaredAr: string;
    sourceOfArrivalAr: string;
    portOfLoadingAr: string; 
    portOfDischargeAr: string; 
    destinationEntityAr: string; 
    exitPortAr?: string;
    isRouteLogical: boolean;
    routeNotesAr: string;
  };
  financialAudit: {
    customsDutyAmount: string; 
    exemptionCode?: string; 
    calculatedExemptionValidity: boolean;
    dutyEvasionSuspicion: boolean;
    serviceFees: {
      amountAr: string;
      isStandard: boolean;
      statusAr: string;
      policyReferenceAr: string;
    };
    inspectionFees: {
      amountAr: string;
      isApplicable: boolean;
      statusAr: string;
      policyReferenceAr: string;
    };
    isPaidInFull: boolean;
    paymentReference?: string;
    financialNotesAr: string;
    unpaidAmountAr?: string;
  };
  regulatoryCompliance: {
    entity: string;
    restrictionTypeAr: string;
    permitRequired: boolean;
    isEvasionDetected: boolean;
    actionRequiredAr: string;
  }[];
  riskAssessment: {
    score: number;
    color: 'green' | 'yellow' | 'red';
    fraudFlags: string[];
    inspectionNotesAr: string; 
  };
  verdictAr: string;
  executiveSummaryAr: string;
  trustScore: number;
}

export enum AppState {
  SPLASH = 'SPLASH',
  SELECTION = 'SELECTION',
  CHAT = 'CHAT',
  TRAINING = 'TRAINING',
  ACADEMY_DASHBOARD = 'ACADEMY_DASHBOARD',
  XRAY_SIMULATOR = 'XRAY_SIMULATOR',
  ADMIN = 'ADMIN',
  TARIFF = 'TARIFF',
  GUIDE = 'GUIDE',
  TRAVELER_GUIDE = 'TRAVELER_GUIDE',
  GCC_GUIDE = 'GCC_GUIDE',
  SERVICES_GUIDE = 'SERVICES_GUIDE',
  SHIPPING_GUIDE = 'SHIPPING_GUIDE',
  PASSENGER_OPS = 'PASSENGER_OPS',
  PASSENGER_PROCEDURES = 'PASSENGER_PROCEDURES',
  GOLD_PRICES = 'GOLD_PRICES',
  GOLD_SCANNER = 'GOLD_SCANNER',
  DOCUMENT_ANALYSIS = 'DOCUMENT_ANALYSIS',
  BODY_LANGUAGE_ANALYSIS = 'BODY_LANGUAGE_ANALYSIS',
  CUSTOMS_POLICIES = 'CUSTOMS_POLICIES',
  CUSTOMS_NOTICES = 'CUSTOMS_NOTICES',
  HAPPINESS_CHARTER = 'HAPPINESS_CHARTER',
  CODE_OF_CONDUCT = 'CODE_OF_CONDUCT',
  CUSTOMS_FEES = 'CUSTOMS_FEES',
  GENERAL_PROCEDURES = 'GENERAL_PROCEDURES',
  SHIPMENT_TRACKING = 'SHIPMENT_TRACKING',
  WAREHOUSES = 'WAREHOUSES',
  CAR_IMPORT = 'CAR_IMPORT',
  VAT_GUIDE = 'VAT_GUIDE',
  IMPORTER_PROCEDURES = 'IMPORTER_PROCEDURES',
  KNOWLEDGE_BASE = 'KNOWLEDGE_BASE',
  VOICE_CALL = 'VOICE_CALL',
  MOTHERHOOD_GUIDE = 'MOTHERHOOD_GUIDE',
  PERFORMANCE_MGMT = 'PERFORMANCE_MGMT',
  DECREE_60 = 'DECREE_60',
  DECREE_34_2024 = 'DECREE_34_2024',
  EXECUTIVE_RESOLUTION_17 = 'EXECUTIVE_RESOLUTION_17',
  LEGISLATIVE_HUB = 'LEGISLATIVE_HUB',
  CREATIVE_VISION = 'CREATIVE_VISION',
  DASHBOARD = 'DASHBOARD'
}

export interface PreciousAnalysis {
  materialType: 'Gold' | 'Silver' | 'Diamond' | 'Other';
  karat?: string;
  purity?: number;
  detectedSigns: string[];
  recommendationAr: string;
  confidence: number;
  estimatedValue: number;
  globalSpotPrice: string;
}

export interface CustomsPolicy {
  id: number;
  category: string;
  title: string;
  summary: string;
  content?: string;
  date: string;
  documentName?: string;
  isCustom?: boolean;
  references?: string[];
}

export interface KnowledgeCase {
  id: number;
  category: string;
  question: string;
  answer: string;
  reference: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface TariffItem {
  sectionAr: string;
  headingNo: string;
  hsCode: string;
  descriptionAr: string;
  descriptionEn: string;
  unit: string;
  dutyRate: string;
}

export interface GuideSection {
  id: string;
  title: string;
  content: string;
  subsections?: { title: string; content: string }[];
}

export interface ServiceDetail {
  id: string;
  name: string;
  description: string;
  fee: string;
  duration: string;
  documents: string[];
  channels: string[];
  icon?: string;
  functionAr?: string;
}

export interface CustomsNotice {
  id: string;
  number: string;
  year: string;
  title: string;
  date: string;
  url: string;
  content: string;
  imageUrl?: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  icon: string;
  description: string;
  content: string;
}

export interface CustomsFee {
  id: string;
  category: string;
  serviceName: string;
  feeAmount: string;
  description: string;
  reference: string;
}

export interface ProcedureStatusChange {
  status: 'Active' | 'Under Review' | 'Archived';
  timestamp: string;
}

export interface CustomsProcedure {
  id: string;
  category: string;
  title: string;
  description: string;
  steps: string[];
  documents: string[];
  lawReference: string;
  icon: string;
  isUpdated?: boolean;
  lastUpdateDate?: string;
  status?: 'Active' | 'Under Review' | 'Archived';
  statusHistory?: ProcedureStatusChange[];
}

export interface WarehouseRecord {
  id: string;
  type: 'ENTRY' | 'EXIT';
  goodsDescription: string;
  quantity: string;
  timestamp: Date;
  officerName: string;
  location: string;
  status: 'Completed' | 'Pending' | 'Under Inspection';
}

export interface GoldWarehouseRecord extends Omit<WarehouseRecord, 'status'> {
  weight: number;
  karat: string;
  valueAED: number;
  revenueCollected: number;
  securitySealId: string;
  status: 'Received' | 'Under Analysis' | 'Certified' | 'Rejected';
}

export interface WarehouseHistoryEntry {
  id: string;
  recordId: string;
  recordType: 'General' | 'Gold';
  action: 'Created' | 'Updated Status' | 'Edited' | 'Deleted';
  details: string;
  user: string;
  timestamp: Date;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  type: 'policy' | 'notice' | 'alert';
  timestamp: Date;
  isRead: boolean;
  targetState: AppState;
}

export interface SavedNote {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
}
