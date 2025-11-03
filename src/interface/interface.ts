import React from "react";

//tabs
export interface TabsData {
  code: string;
  title: string;
  path: string;
  queryParams?: any;
}
export interface selectBoxOptions {
  label: string;
  code: string;
  disabled: boolean;
}
export interface NotifConfig {
  msg: string;
  variant?: "default" | "error" | "success" | "warning" | "info";
  showClose?: () => {};
  duration?: number;
}
export interface SideBarItems {
  code?: string;
  tabCode?: string;
  dropdown?: boolean;
  linkData?: {
    path?: string;
    title?: string;
  };
  items?: SideBarItems[];
  iconName?: React.ReactNode;
  order?: number;
}
export interface MenuRole {
  code: string;
  dropdown?: boolean;
  tabCode?: string;
  dropdownName?: string;
  linkData: {
    path: string;
    title?: string;
    description?: string;
    img?: string;
  };
  iconName?: React.ReactNode;
  items?: SideBarItems[];
  order?: number;
}

export interface FieldProps {
  userName: string;
  password: string;
}

export interface User {
  id: number;
  userName: string;
  phoneNumber: string;
  warehouseId: number;
  organizationName: string;
  fullName: string;
  role: string;
  roleId: number;
  state: string;
  stateId: number;
  isParent: boolean;
  modules: number[];
  permissions: string[];
}

export interface AuthToken {
  token: string;
  user: User;
}
export interface SaleData {
  id: number;
  docNumber: string;
  storeClientId: number;
  storeWarehouseId: number;
  warehouseId: number;
  storeEmployeeId: number;
  sum: number;
  docDate: string;
  statusId: number;
  stateId: number;
  state: string;
  status: string;
  storeClient: string;
  storeEmployee: string;
  storeWarehouse: string;
  soldPrice: number;
  sellingPrice: number;
}
export interface FinancialData {
  docSale: string;
  statusId: number;
  status: string;
  saleId: number;
  transactionTypeId: number;
  amount: number;
  amountUsd: number;
  encashmentDate: string;
  amountUzs: number;
  cashbox: string;
  cashboxId: number;
  client: string;
  exchangeAmount: number;
  clientId: number;
  convertedAmount: number;
  counterParty: string;
  counterPartyId: number;
  currency: string;
  currencyExchangeRate: number;
  currencyExchangeRateId: number;
  currencyId: number;
  description: string;
  expenseType: string;
  expenseTypeId: number;
  farm: number;
  farmId: number;
  bankId: number;
  bank: string;
  id: number;
  operationType: string;
  operationTypeId: number;
  organization: string;
  warehouseId: number;
  paymentDate: string;
  paymentSystemType: string;
  paymentSystemTypeId: number;
  state: string;
  stateId: number;
}

export interface ProductData {
  id: number;
  name: string;
  description: string;
  stateId: number;
  createdDate: string;
  state: string;
}
export interface ProductTypeChildrenData {
  id: number;
  name: string;
  productCategoryId: number;
  productCategory: string;
  sapCode: string;
  description: string | null;
  productTypeId: number;
  counterPartyId: number;
  limit: number;
  price: number;
  stateId: number;
  createdDate: string;
  counterParty: string | null;
  productTables: any[];
  purchaseProducts: any[];
  productRevaluationTables: any[];
  state: string | null;
  new?: boolean;
  idIndex?: number;
}
export interface ProductTypeData {
  id: number;
  name: string;
  description: string | null;
  stateId: number;
  state: string;
  createdDate: string;
  products: ProductTypeChildrenData[];
}

export interface WarehouseData {
  id: number;
  name: string;
  count: number;
  totalPrice: number;
  currencyId: number;
  currency: string;
}
export interface WarehouseProductData {
  id: number;
  name: string;
  sapCode: string;
  price: number;
  currencyId: number;
  currency: string;
  limit: number;
  remainder: number;
  quantityReserved: number;
  productType: string;
  productTypeId: number;
  totalPrice: number;
  counterPartyId: number;
  counterParty: string;
  isMandatory: boolean;
}
export interface WarehouseProductSerialData {
  id: number;
  productId: number;
  productTypeId: number;
  serialNumber: string;
  markingNumber: string;
  statusId: number;
  currencyId: number;
  currency: string | null;
  sapCode: string;
  hasDocument: boolean;
  product: string;
  price: number;
}
export interface ProductIncomeData {
  id: number;
  docNumber: string;
  docSaleNumber: string;
  price: number;
  docDate: string;
  statusId: number;
  stateId: number;
  state: string;
  status: string;
  totalPrice: number;
  counterParty: string;
  counterPartyId: number;
}

export interface ProductAcceptedData {
  id: number;
  ownerId: number;
  name: string;
  sapCode: string;
  price: number;
  markingNumber: string | null;
  productId: number | null;
  productName: string;
  serialNumber: string;
  stateId: number;
  statusId: number;
  quantity: number;
  state: string;
  counterPartyId: number | null;
  indexId: number | null;
  customSearialNumber: string;
}

export interface ProductSaleScannedData {
  id: number;
  product: string;
  productTableId: number;
  name: string;
  price: number;
  productId: number;
  serialNumber: string;
  salePrice: number;
  soldPrice: number;
}
export interface ProductAcceptMainData {
  id: number;
  docNumber: string;
  docSaleNumber: string;
  price: number;
  docDate: string;
  counterPartyId?: number | null;
  statusId: number;
  stateId: number;
  state: string;
  status: string;
  comeProductTables: ProductAcceptedData[];
}
export interface SelectData {
  name: string;
  id: number;
  code: string;
  isPossibleBorrow: boolean;
}
//purchase

export interface PurchaseChildTableData {
  id: number;
  name: string;
  sapCode: string;
  price: number;
  currencyId: number;
  currency: string;
  productType: string;
  productTypeId: number;
  productId: number;
  quantity: number;
  totalPrice: number;
}
export interface PurchaseTableData {
  id: number;
  docNumber: string;
  counterPartyId: number;
  docDate: string;
  statusId: number;
  stateId: number;
  counterParty: string;
  totalPrice: number;
  state: string;
  status: string;
  purchaseProducts: PurchaseChildTableData[];
}

//revaulations
export interface ReassessmentChildData {
  id: number;
  newPrice: number;
  oldPrice: number;
  markupPrice: number;
  product: string;
  productId: number;
  sapCode: string;
}
export interface ReassessmentData {
  description: string;
  docDate: string;
  docNumber: string;
  id: number;
  warehouseId: number;
  markupPriceTables: ReassessmentChildData[];
  productRevaluationTables: ReassessmentChildData[];
  state: string;
  stateId: number;
}

//setting

export interface OrganizationData {
  id: number;
  shortName: string;
  fullName: string;
  inn: string;
  regionId: number;
  region: string;
  districtId: number;
  district: string;
  address: string;
  phoneNumber: string;
  director: string;
  directorId: number;
  code: string;
  stateId: number;
  state: string;
  createdDate: string;
}
export interface SupplierData {
  id: number;
  name: string;
  phoneNumber: string;
  inn: string;
  regionId: number;
  districtId: number;
  address: string | null;
  description: string | null;
  stateId: number;
  createdDate: string;
  currencyId: number;
  currency: string;
  district: string;
  region: string;
  state: string;
}
export interface ClientData {
  address: string;
  balance: number;
  category: string;
  clientRemainderId: number;
  code: string | null;
  debtLimit: number;
  description: string | null;
  id: number;
  name: string;
  payment: number;
  phoneNumber: string;
  purchase: number;
  state: string;
  stateId: number;
  telegramState: string;
  telegramStateId: number;
  wareHouse: string;
  wareHouseId: number;
}
export interface StaffData {
  description: string;
  fullName: string;
  id: number;
  organization: string;
  warehouseId: number;
  state: string;
  stateId: number;
}
export interface DirectorData {
  fullName: string;
  id: number;
  phoneNumber: string;
  state: string;
  stateId: number;
}
export interface IncomeExpenseTypeData {
  createdDate: string;
  description: string | null;
  id: number;
  name: string;
  operationType: string;
  operationTypeId: number;
  state: string;
  stateId: number;
}
export interface UserData {
  id: number;
  userName: string;
  phoneNumber: string;
  warehouseId: number;
  shortName: string;
  fullName: string;
  roleId: number;
  lastAccessTime: string | null;
  stateId: number;
  createdDate: string;
  state: string;
  role: string;
  organization: string;
  userOrganizations: {
    userId: number;
    warehouseId: number;
    organization: string | null;
  }[];
}
export interface BankData {
  id: number;
  name: string;
  stateId: number;
  firmId: number;
  createdDate: string;
  firm: string;
  state: string;
  warehouseId?: number | null;
  organization?: string;
  organizationBanks: {
    id: number;
    organization: string;
    warehouseId: number;
  }[];
}
export interface DebtFromSupplierData {
  currencyId: number;
  remainderBalance: number;
  remainderDate: string;
  counterPartyId: number;
  warehouseId: number;
  amount: number;
  counterParty: string;
  createdDate: string;
  currency: string;
  id: number;
  remainderAmount: number;
}

//sale

export interface SaleMainData {
  createdUserId: number;
  clientNumber: string;
  docDate: string;
  docNumber: string;
  id: number;
  modifiedUserId: number | null;
  warehouseId: number;
  payments: SalePaymentData[];
  state: string;
  stateId: number;
  status: string;
  statusId: number;
  storeClient: string;
  storeClientId: number;
  storeEmployee: string;
  storeEmployeeId: number;
  storeWarehouseId: number;
  tables: SaleMainTableChildData[];
}
export interface SalePaymentData {
  amount: number;
  bankId: number | null;
  cashboxId: number;
  clientId: number;
  createdDate: string;
  currencyExchangeRateId: number;
  currencyId: number;
  description: string;
  id: number;
  operationType: string;
  operationTypeId: number;
  warehouseId: number;
  paymentDate: string;
  paymentSystemType: string;
  paymentSystemTypeId: number;
  saleId: number;
  stateId: number;
  transactionTypeId: number;
}
export interface SaleMainTableChildData {
  id: number;
  organization: string;
  warehouseId: number;
  ownerId: number;
  product: string;
  productId: number;
  productTable: string;
  productTableId: number;
  productType: string;
  productTypeId: number;
  soldPrice: number;
  sellingPrice: number;
}

export interface BalanceData {
  bankId: number;
  bank: string;
  name: string;
  id: number;
  fullName: string;
  counterPartyId: number;
  remainderBalance: number;
  currencyId: number;
  counterParty: string;
  currency: string;
  warehouseId: number;
  remainderDate: string;
  stateId: number;
  remainderBalanceUzs: number;
  remainderBalanceUsd: number;
  organization: string;
  state: string;
}
export interface CurrencyData {
  id: number;
  exchangeRate: number;
  warehouseId: number;
  rateDate: string;
  stateId: number;
  state: string;
}
export interface SaleBonusData {
  createdDate: string;
  directorBonus: number;
  id: number;
  managerBonus: number;
  product: string;
  startDate: string;
  endDate: string;
  productId: number;
  state: string;
  stateId: number;
}
//pricelist
export interface PriceListProductsData {
  productId?: number;
  code?: string;
  product?: string;
  sapCode?: string;
  id?: number;
  startingPrice?: number;
  percent?: number;
  markupPrice?: number;
  sellingPrice?: number;
  percentForThreeMonth?: number;
  percentForSixMonth?: number;
  percentForNineMonth?: number;
  percentForTwelveMonth?: number;
  price?: number;
  oldPrice?: number;
  newPrice?: number;
  threeMonthPrice?: number;
  sixMonthPrice?: number;
  nineMonthPrice?: number;
  key: string;
  twelveMonthPrice?: number;
  parentData?: boolean;
}
export interface PriceListData {
  startingPrice: any;
  productTypeId?: number;
  productType?: string;
  key: string;
  parentData?: boolean;
  products: PriceListProductsData[]; // Made optional
  children: PriceListProductsData[];
}

// report

//cashfirm report

export interface CashFirmReportChildData {
  id: number | null;
  recordTypeValue: string | null;
  orderNumber: number;
  dateTime: string;
  name: string | null;
  description: string | null;
  counterParty: string | null;
  initialBalanceUzs: number;
  initialBalanceUsd: number;
  incomeUsd: number | null;
  incomeUzs: number | null;
  expenseUsd: number | null;
  expenseUzs: number | null;
  finalBalanceUzs: number;
  finalBalanceUsd: number;
}
export interface CashFirmReportData {
  name: string;
  tableList: CashFirmReportChildData[];
  initialBalanceUzs: number;
  initialBalanceUsd: number | null;
  incomeUsd: number | null;
  incomeUzs: number | null;
  expenseUsd: number | null;
  expenseUzs: number | null;
  finalBalanceUzs: number;
  finalBalanceUsd: number | null;
  parentData: boolean;
}

//suppliyer report
export interface SupplierReportChildData {
  id: number;
  recordTypeValue: number;
  orderNumber: number;
  transactionDate: string;
  incomeSumUsd: number | null;
  expenseSumUzs: number | null;
  expenseSumUsd: number | null;
  exchangeRate: number | null;
  farmId: number | null;
  farmName: string | null;
  description: string | null;
}

export interface SupplierReportData {
  beforeBalance: number;
  afterBalance: number;
  name: string | null;
  incomeSum: number;
  expenseSum: number;
  secondTable: SupplierReportChildData[];
}

//product turnover report
export interface StoreProfitReportChildProductsClientData {
  client: string;
  clientId: number;
  quantity: number;
  totalPrice: number;
  key: string;
  parentData: boolean;
}
export interface StoreProfitReportChildProductsData {
  product: string;
  productId: number;
  sapCode: string;
  clients: StoreProfitReportChildProductsClientData[];
  key: string;
  parentData: boolean;
  client: string;
}
export interface ProductTurnoverReportChildData {
  finalQuantity: number;
  initialQuantity: number;
  ordinalNumber: number;
  product: string;
  productId: number;
  receivedQuantity: number;
  soldQuantity: number;
}
export interface ProductTurnoverReportData {
  finalQuantity: number;
  initialQuantity: number;
  receivedQuantity: number;
  soldQuantity: number;
  products: ProductTurnoverReportChildData[];
}
//expense type report
export interface ExpenseTypeReportAmountByTypeData {
  expenseTypeId: number;
  expenseType: string;
  amount: number;
}
export interface ExpenseTypeReportExpensesData {
  amountConverted: number;
  amountUsd: number | null;
  amountUzs: number;
  currencyId: number;
  description: string;
  exchangeRate: number;
  id: number;
  name: string;
  paymentDate: string;
}
//client report
export interface ClientReportChildData {
  currencyId: null;
  dateTime: "1900-05-01T00:00:00";
  description: null;
  expenseSumUsd: null;
  expenseSumUzs: null;
  expenseUzsConvertToUsd: null;
  finalBalance: 0;
  id: null;
  incomeSumUsd: null;
  incomeSumUzs: null;
  incomeUzsConvertToUsd: null;
  initialBalance: 0;
  name: null;
  orderSum: null;
  ordinalNumber: 1;
  paymentSystemType: null;
  paymentSystemTypeId: null;
  recordTypeValue: 0;
  transactionTypeId: null;
}
export interface ClientReportData {
  expenseSumUsd: 0;
  expenseSumUzs: 0;
  expenseUzsConvertToUsd: 0;
  finalBalance: 0;
  incomeSumUsd: 0;
  incomeSumUzs: 0;
  incomeUzsConvertToUsd: 0;
  initialBalance: 0;
  id: number;
  recordTypeValue: number;
  name: "Test";
  orderSum: 0;
  parentData: boolean;
  tables: ClientReportChildData[];
}
export interface MonthlyBonusViewChildData {
  id: number;
  productId: number;
  standardDiscount: number;
  extraDiscount: number;
  stateId: number;
  createdDate: string;
  product: string;
  sapCode: string;
  state: string;
}
export interface MonthlyBonusViewData {
  id: number;
  bonusName: string;
  startDate: string;
  endDate: string;
  wareHouseId: number;
  stateId: number;
  createdDate: string;
  wareHouse: string;
  state: string;
  tables: MonthlyBonusViewChildData[];
}

export interface MonthlyBonusData {
  id: number;
  bonusName: string;
  startDate: string;
  endDate: string;
  wareHouseId: number;
  stateId: number;
  createdDate: string;
  wareHouse: string;
  state: string;
}

export interface MonthlyBonusReportChildData {
  productId: number;
  quantity: number;
  sapCode: string;
  product: string;
  productType: string;
  productTypeId: number;
  totalSoldPrice: number;
  totalDiscountedPrice: number;
  totalDiscount: number;
  commonDiscount: number;
  standardDiscount: number;
  extraDiscount: number | null;
  totalExtraDiscount: number | null;
  totalStandardDiscount: number;
  parentData: boolean;
}

export interface MonthlyBonusReportData {
  client: string;
  clientId: number;
  organization: string;
  warehouseId: number;
  organizationCategoryId: number;
  organizationCategory: string;
  totalExtraDiscount: number;
  totalStandardDiscount: number;
  totalDiscount: number;
  totalPurchasePrice: number;
  parentData: boolean;
  totalDiscountedPrice: number;
  results: MonthlyBonusReportChildData[];
}

// store profit
export interface StoreProfitReportChildData {
  bonus: 3.71;
  bonusPercent: 7;
  client: "Kamol KIF Shirinlik";
  clientId: 81;
  direcertorBonus: 3;
  managerBonus: 7;
  product: "Посудомоечная машина AVL-DW14D Тём.Инокс";
  productId: 149;
  purchaseBonus: 53;
  purchasePrice: 653;
  parentData: boolean;
  byBonus: boolean;
  bySale: boolean;
  renderExpand: boolean;
  quantity: 1;
  salePrice: 740.4580152671756;
}
export interface StoreProfitReportDirectorData {
  bonus: 7.07;
  bonusPercent: 3;
  id: 1;
  managers: StoreProfitReportManagerData[];
  name: "Ulug'bek";
  purchaseBonus: 101;

  byBonus: boolean;
  bySale: boolean;
  purchasePrice: 2698;
  quantity: 5;
  parentData: boolean;
  renderExpand: boolean;
  sales: StoreProfitReportChildData[];
  salePrice: 2698;
}
export interface StoreProfitReportManagerData {
  bonus: 3.71;
  bonusPercent: 7;
  id: 4;
  name: "Alisher Xojiev";
  purchaseBonus: 53;
  purchasePrice: 2216;
  parentData: boolean;
  quantity: 4;

  byBonus: boolean;
  bySale: boolean;
  renderExpand: boolean;
  salePrice: 2216;
  sales: StoreProfitReportChildData[];
}
export interface StoreProfitReportData {
  parentData: boolean;
  organization: string;
  directors: StoreProfitReportDirectorData[];
  managers: StoreProfitReportManagerData[];
}

// store profits report
export interface StoreProfitChildProductsClientData {
  client: string;
  clientId: number;
  quantity: number;
  soldPrice: number;
  profit: number;
  totalPrice: number;
  key: string;
  parentData: boolean;
}
export interface StoreProfitChildProductsData {
  product: string;
  productId: number;
  sapCode: string;
  clients: StoreProfitChildProductsClientData[];
  key: string;
  parentData: boolean;
  soldPrice: number;
  profit: number;
  client: string;
}
export interface StoreProfitChildData {
  counterPartyId: number;
  counterParty: string;
  saleSum: number;
  purchaseSum: number;
  starndartBonusSum: number;
  renderExpand: boolean;
  extraBounusSum: number;
  parentData: boolean;
  profit: number;
  products: StoreProfitChildProductsData[];
}
export interface StoreProfitData {
  extraBounusSum: number;
  organization: string;
  parentData: boolean;
  renderExpand: boolean;
  warehouseId: number;
  profit: number;
  purchaseSum: number;
  products: StoreProfitChildProductsData[];
  saleSum: number;
  starndartBonusSum: number;
  tables: StoreProfitChildData[];
}
//ProductTracking

export interface ProductTrackingData {
  actionTypeId: number;
  client: string | null;
  clientId: number | null;
  counterParty: string;
  counterPartyId: number;
  createdDate: string;
  createdUserId: number | null;
  description: string;
  docId: number;
  docNumber: string;
  eventDate: string;
  from: string;
  id: number;
  organization: string;
  warehouseId: number;
  product: string;
  productTableId: number;
  sapCode: string;
  sendTo: string;
  status: string;
  statusId: number;
}
