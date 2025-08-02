import NotFound from "@/components/NotFound";
import AuthLayout from "@/layouts/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import Employeeabsense from "@/pages/crm/employeeabsense/Employeeabsense";
import EmployeeAttendance from "@/pages/crm/employeeattendance/EmployeeAttendance";
import GapAnalize from "@/pages/crm/gapanalize/GapAnalize";
import DashboardAll from "@/pages/dashboard/dashboardall/DashboardAll";
import DashboardWarehouse from "@/pages/dashboard/dashboardwarehouse/DashboardWarehouse";
import SupplierBalance from "@/pages/finance/balances/supplier/SupplierBalance";
import CurrencyExchange from "@/pages/finance/currencyexchange/CurrencyExchange";
import Encashment from "@/pages/finance/encashment/Encashment";
import EncashmentAddEdit from "@/pages/finance/encashment/parts/addedit/EncashmentAddEdit";
import Expense from "@/pages/finance/expense/Expense";
import ExpenseAddEdit from "@/pages/finance/expense/parts/addedit/ExpenseAddEdit";
import FinancialAid from "@/pages/finance/financialaid/FinancialAid";
import OtherExpenseFirm from "@/pages/finance/otherexpensefirm/OtherExpenseFirm";
import OtherExpenseSupplier from "@/pages/finance/otherexpensesupplier/OtherExpenseSupplier";
import PaymentSupplierAdd from "@/pages/finance/paymentsupplier/parts/add/PaymentSupplierAdd";
import PaymentSupplier from "@/pages/finance/paymentsupplier/PaymentSupplier";
import Income from "@/pages/finance/income/Income";
import PaymentClientAddEdit from "@/pages/finance/paymentclient/parts/addedit/PaymentClientAddEdit";
import ClientView from "@/pages/finance/paymentclient/parts/view/ClientView";
import InfoClient from "@/pages/finance/paymentclient/parts/view/InfoClient";
import Payment from "@/pages/finance/paymentclient/parts/view/Payment";
import PaymentHistory from "@/pages/finance/paymentclient/parts/view/PaymentHistory";
import PaymentClient from "@/pages/finance/paymentclient/PaymentClient";
import Login from "@/pages/login/Login";
import ProductTracking from "@/pages/product-tracking/ProductTracking";
import ProductAccept from "@/pages/purchase/productincome/parts/ProductAccept";
import ProductAcceptView from "@/pages/purchase/productincome/parts/ProductAcceptView";
import ProductIncome from "@/pages/purchase/productincome/ProductIncome";
import PurchasesView from "@/pages/purchase/purchases/parts/PurchasesView";
import Purchases from "@/pages/purchase/purchases/Purchases";
import ReturnClient from "@/pages/purchase/returnclient/ReturnClient";
import ReturnSupplier from "@/pages/purchase/returnsupplier/ReturnSupplier";
import CashboxReport from "@/pages/reports/cashboxreport/CashboxReport";
import ClientDebt from "@/pages/reports/clientsdebt/ClientDebt";
import ClientReport from "@/pages/reports/clientsreport/ClientReport";
import CurrencyDefferency from "@/pages/reports/currencydefferency/CurrencyDefferency";
import ExpenseTypeReport from "@/pages/reports/expensetypereport/ExpenseTypeReport";
import ProductRevaulation from "@/pages/reports/productrevaulation/ProductRevaulation";
import ProductTurnoverReport from "@/pages/reports/productturnoverreport/ProductTurnoverReport";
import SupplierReport from "@/pages/reports/supplierreport/SupplierReport";
import PriceList from "@/pages/sale/pricelist/PriceList";
import ReassessmentUpdate from "@/pages/sale/reassessment/parts/ReassessmentUpdate";
import ReassessmentView from "@/pages/sale/reassessment/parts/ReassessmentView";
import Reassessment from "@/pages/sale/reassessment/Reassessment";
import SaleToClientAdd from "@/pages/sale/saleclient/parts/add/SaleToClientAdd";
import SaleView from "@/pages/sale/saleclient/parts/view/SaleView";
import SaleClient from "@/pages/sale/saleclient/SaleClient";
import Bank from "@/pages/settings/parts/bank/Bank";
import Cashbox from "@/pages/settings/parts/cashbox/Cashbox";
import Client from "@/pages/settings/parts/client/Client";
import Currency from "@/pages/settings/parts/currency/Currency";
import DefaultBalance from "@/pages/settings/parts/defaultbalance/DefaultBalance";
import BankDefaultBalance from "@/pages/settings/parts/defaultbalance/parts/bank/BankDefaultBalance";
import CashboxDefaultBalance from "@/pages/settings/parts/defaultbalance/parts/cashbox/CashboxDefaultBalance";
import ClientDefaultBalance from "@/pages/settings/parts/defaultbalance/parts/client/ClientDefaultBalance";
import SupplierDefaultBalance from "@/pages/settings/parts/defaultbalance/parts/supplier/SupplierDefaultBalance";
import Firm from "@/pages/settings/parts/firm/Firm";
import Organization from "@/pages/settings/parts/organizations/Organization";
import OrganizationAdd from "@/pages/settings/parts/organizations/OrganizationAdd";
import Role from "@/pages/settings/parts/role/Role";
import RoleAdd from "@/pages/settings/parts/role/RoleAdd";
import Staff from "@/pages/settings/parts/staff/Staff";
import Supplier from "@/pages/settings/parts/supplier/Supplier";
import SupplierAddEdit from "@/pages/settings/parts/supplier/SupplierAddEdit";
import User from "@/pages/settings/parts/user/User";
import UserAdd from "@/pages/settings/parts/user/UserAdd";
import Settings from "@/pages/settings/Settings";
import ProductAddEdit from "@/pages/warehouses/products/product/parts/addedit/ProductAddEdit";
import Product from "@/pages/warehouses/products/product/Product";
import Warehouse from "@/pages/warehouses/warehouse/Warehouse";
import WarehouseProduct from "@/pages/warehouses/warehouse/warehouseproducts/WarehouseProduct";
import { createBrowserRouter, Outlet, RouteObject } from "react-router-dom";
import BankReport from "@/pages/reports/bankreport/BankReport";
import ExpenseType from "@/pages/settings/parts/expensetype/ExpenseType";
import IncomeType from "@/pages/settings/parts/incometype/IncomeType";
import IncomeAddEdit from "@/pages/finance/income/parts/IncomeAddEdit";
import OtherExpenseFirmAddEdit from "@/pages/finance/otherexpensefirm/parts/OtherExpenseFirmAddEdit";
import Profit from "@/pages/reports/storebalance/StoreBalance";
import OtherExpenseSupplierAddEdit from "@/pages/finance/otherexpensesupplier/parts/OtherExpenseSupplierAddEdit";
import MonthlyBonus from "@/pages/reports/monthlybonus/MonthlyBonus";
import MonthlyBonusView from "@/pages/reports/monthlybonus/parts/MonthlyBonusView";
import MonthlyBonusReport from "@/pages/reports/monthlybonus/parts/MonthlyBonusReport";
import BonusExcelImport from "@/pages/reports/monthlybonus/BonusExcelImport";
import StoreProfit from "@/pages/reports/storeprofit/StoreProfit";
import Director from "@/pages/settings/parts/director/Director";
import SaleBonus from "@/pages/settings/parts/salebonus/SaleBonus";
import ProductIncomeExcelImport from "@/pages/purchase/productincome/importfile/ProductIncomeExcelImport";
import EmployeeBonusFromSale from "@/pages/reports/employeebonusfromsale/EmployeeBonusFromSale";
import DebtFromSupplier from "@/pages/settings/parts/debtfromsupplier/DebtFromSupplier";
import { BonusForProduct } from "@/pages/settings/parts/bonusforproduct/BonusForProduct";
import MarkupPrice from "@/pages/sale/markupprice/MarkupPrice";
import MarkupPriceUpdate from "@/pages/sale/markupprice/parts/MarkupPriceUpdate";
import MarkupPriceView from "@/pages/sale/markupprice/parts/MarkupPriceView";

const routes: RouteObject[] = [
  {
    path: "",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        element: <MainLayout />,
        children: [
          {
            // dashboard
            path: "/main/dashboard",
            element: <Outlet />,
            children: [
              {
                path: "dashboardfirst",
                element: <DashboardWarehouse />,
              },
              {
                path: "dashboardsecond",
                element: <DashboardAll />,
              },
            ],
          },
          {
            // warehouse
            path: "/main/warehouses",
            element: <Outlet />,
            children: [
              {
                path: "warehouse",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Warehouse />,
                  },
                  {
                    path: ":id",
                    element: <WarehouseProduct />,
                  },
                ],
              },
              {
                path: "product",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Product />,
                  },
                  {
                    path: "add",
                    element: <ProductAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <ProductAddEdit />,
                  },
                ],
              },
              {
                path: "price-list",
                element: <PriceList />,
              },
            ],
          },
          {
            // finance
            path: "/main/finance",
            element: <Outlet />,
            children: [
              {
                path: "payment-client",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <PaymentClient />,
                  },
                  {
                    path: ":id/:clientName",
                    element: <ClientView />,
                    children: [
                      {
                        path: "info",
                        element: <InfoClient />,
                      },
                      {
                        path: "payment-history",
                        element: <PaymentHistory />,
                      },
                      {
                        path: "payment",
                        element: <Payment />,
                      },
                    ],
                  },
                  {
                    path: "add",
                    element: <PaymentClientAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <PaymentClientAddEdit />,
                  },
                ],
              },
              {
                path: "payment-counter-agent",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <PaymentSupplier />,
                  },
                  {
                    path: "add",
                    element: <PaymentSupplierAdd />,
                  },
                  {
                    path: "edit/:id",
                    element: <PaymentSupplierAdd />,
                  },
                ],
              },
              {
                path: "mutual-calc-supplier",
                element: <OtherExpenseSupplier />,
              },
              {
                path: "otherexpense-supplier",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <OtherExpenseSupplier />,
                  },
                  {
                    path: "add",
                    element: <OtherExpenseSupplierAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <OtherExpenseSupplierAddEdit />,
                  },
                ],
              },
              {
                path: "otherexpense-firm",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <OtherExpenseFirm />,
                  },
                  {
                    path: "add",
                    element: <OtherExpenseFirmAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <OtherExpenseFirmAddEdit />,
                  },
                ],
              },
              {
                path: "encashment",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Encashment />,
                  },
                  {
                    path: "add",
                    element: <EncashmentAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <EncashmentAddEdit />,
                  },
                ],
              },
              {
                path: "financial-aid",
                element: <FinancialAid />,
              },
              {
                path: "currency-exchange",
                element: <CurrencyExchange />,
              },
              {
                path: "balance",
                element: <SupplierBalance />,
              },
              {
                path: "expense",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Expense />,
                  },
                  {
                    path: "add",
                    element: <ExpenseAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <ExpenseAddEdit />,
                  },
                ],
              },
              {
                path: "income",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Income />,
                  },
                  {
                    path: "add",
                    element: <IncomeAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <IncomeAddEdit />,
                  },
                ],
              },
            ],
          },
          {
            // sale
            path: "/main/sale",
            element: <Outlet />,
            children: [
              {
                path: "expense-product",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <SaleClient />,
                  },
                  {
                    path: "add",
                    element: <SaleToClientAdd />,
                  },
                  {
                    path: "view/:id",
                    element: <SaleView />,
                  },
                ],
              },
              {
                path: "store-profit",
                element: <StoreProfit />,
              },
              {
                path: "reassessment",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Reassessment />,
                  },
                  {
                    path: "edit",
                    element: <ReassessmentUpdate />,
                  },
                  {
                    path: "view/:id",
                    element: <ReassessmentView />,
                  },
                ],
              },
              {
                path: "markup-price",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <MarkupPrice />,
                  },
                  {
                    path: "edit",
                    element: <MarkupPriceUpdate />,
                  },
                  {
                    path: "view/:id",
                    element: <MarkupPriceView />,
                  },
                ],
              },
            ],
          },
          {
            // report
            path: "/main/report",
            element: <Outlet />,
            children: [
              {
                path: "reports",
                element: <ClientReport />,
              },
              {
                path: "report-from-supplier",
                element: <SupplierReport />,
              },
              {
                path: "mutual-calc-firm",
                element: <OtherExpenseFirm />,
              },
              {
                path: "client-data",
                element: <ClientDebt />,
              },
              {
                path: "report-from-finance",
                element: <CashboxReport />,
              },
              {
                path: "report-expense-type",
                element: <ExpenseTypeReport />,
              },
              {
                path: "product-turnover",
                element: <ProductTurnoverReport />,
              },
              {
                path: "store-balance",
                element: <Profit />,
              },
              {
                path: "employee-bonus-from-sale",
                element: <EmployeeBonusFromSale />,
              },
              {
                path: "report-from-supplier",
                element: <SupplierReport />,
              },
              {
                path: "product-revaluation",
                element: <ProductRevaulation />,
              },
              {
                path: "currency-exchange-defference",
                element: <CurrencyDefferency />,
              },
              {
                path: "report-from-bank",
                element: <BankReport />,
              },
            ],
          },
          {
            // crm
            path: "/main/crm",
            element: <Outlet />,
            children: [
              {
                path: "employee-attendance",
                element: <EmployeeAttendance />,
              },
              {
                path: "gap-analize",
                element: <GapAnalize />,
              },
              {
                path: "employee-absence",
                element: <Employeeabsense />,
              },
            ],
          },
          {
            // purchase
            path: "/main/purchase",
            element: <Outlet />,
            children: [
              {
                path: "monthly-bonus",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <MonthlyBonus />,
                  },
                  {
                    path: "excel-import",
                    element: <BonusExcelImport />,
                  },
                  {
                    path: ":id",
                    element: <Outlet />,
                    children: [
                      {
                        index: true,
                        element: <MonthlyBonusView />,
                      },
                      {
                        path: "report-bonus",
                        element: <MonthlyBonusReport />,
                      },
                    ],
                  },
                ],
              },
              {
                path: "income-product",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <ProductIncome />,
                  },
                  {
                    path: "excel-import",
                    element: <ProductIncomeExcelImport />,
                  },
                  {
                    path: "shop/:shopId",
                    element: <ProductAccept />,
                  },
                  {
                    path: "view/:id",
                    element: <ProductAcceptView />,
                  },
                ],
              },
              {
                path: "purchases",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Purchases />,
                  },
                  {
                    path: "shop/:id",
                    element: <PurchasesView />,
                  },
                ],
              },
              {
                path: "return/counteragent",
                element: <ReturnSupplier />,
              },
              {
                path: "return/client",
                element: <ReturnClient />,
              },
            ],
          },
          {
            // productTrackind
            path: "/main/product-tracking",
            element: <ProductTracking />,
          },
          {
            //settings
            path: "main/settings",
            element: <Outlet />,
            children: [
              {
                index: true,
                element: <Settings />,
              },
              {
                path: "roles",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Role />,
                  },
                  {
                    path: "add",
                    element: <RoleAdd />,
                  },
                  {
                    path: "edit/:id",
                    element: <RoleAdd />,
                  },
                ],
              },
              {
                path: "bonus-for-products",
                element: <BonusForProduct />,
              },
              {
                path: "organization",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Organization />,
                  },
                  {
                    path: "add",
                    element: <OrganizationAdd />,
                  },
                  {
                    path: "edit/:id",
                    element: <OrganizationAdd />,
                  },
                ],
              },
              {
                path: "director",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Director />,
                  },
                ],
              },
              {
                path: "sale-bonus",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <SaleBonus />,
                  },
                ],
              },
              {
                path: "supplier",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Supplier />,
                  },
                  {
                    path: "add",
                    element: <SupplierAddEdit />,
                  },
                  {
                    path: "edit/:id",
                    element: <SupplierAddEdit />,
                  },
                ],
              },
              {
                path: "debt-from-supplier",
                element: <DebtFromSupplier />,
              },
              {
                path: "staff",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Staff />,
                  },
                ],
              },
              {
                path: "user",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <User />,
                  },
                  {
                    path: "add",
                    element: <UserAdd />,
                  },
                  {
                    path: "edit/:id",
                    element: <UserAdd />,
                  },
                ],
              },
              {
                path: "clients",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Client />,
                  },
                ],
              },
              {
                path: "currency",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Currency />,
                  },
                ],
              },
              {
                path: "firm",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Firm />,
                  },
                ],
              },
              {
                path: "bank",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Bank />,
                  },
                ],
              },
              {
                path: "expense-type",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <ExpenseType />,
                  },
                ],
              },
              {
                path: "income-type",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <IncomeType />,
                  },
                ],
              },
              {
                path: "cashbox",
                element: <Outlet />,
                children: [
                  {
                    index: true,
                    element: <Cashbox />,
                  },
                ],
              },
              {
                path: "default-balance",
                element: <DefaultBalance />,
                children: [
                  {
                    path: "counter-agent",
                    element: <SupplierDefaultBalance />,
                  },
                  {
                    path: "farm",
                    element: <BankDefaultBalance />,
                  },
                  {
                    path: "client",
                    element: <ClientDefaultBalance />,
                  },
                  {
                    path: "cash",
                    element: <CashboxDefaultBalance />,
                  },
                ],
              },
            ],
          },
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export const router = createBrowserRouter(routes, {
  future: {
    v7_fetcherPersist: true,
  },
});
