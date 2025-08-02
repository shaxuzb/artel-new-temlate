import {
  MdHome,
  MdRealEstateAgent,
  // MdAccountBalanceWallet,
  // MdCurrencyExchange,
  MdDashboard,
  MdPriceCheck,
} from "react-icons/md";
import {
  FaBitcoin,
  FaProductHunt,
  // FaHandsHelping,
  FaUserCog,
  FaUserFriends,
  FaUsers,
  // FaUsers,
} from "react-icons/fa";
import {
  AiFillDollarCircle,
  AiFillPayCircle,
  AiFillProduct,
} from "react-icons/ai";
import { PiWarehouseFill } from "react-icons/pi";
import { GiExpense, GiProfit } from "react-icons/gi";
import {
  FaBinoculars,
  FaBuildingUser,
  FaCartShopping,
  FaClipboardUser,
  FaScaleUnbalanced,
  // FaUser,
  FaUserPlus,
} from "react-icons/fa6";
import { BsBuildingFillGear, BsCashCoin } from "react-icons/bs";
import {
  BiPurchaseTag,
  BiSolidBank,
  BiSolidCategory,
  BiSolidReport,
  // BiSolidReport,
} from "react-icons/bi";
import { permissionList } from "./permissonList";
import {
  TbCashRegister,
  TbReportMoney,
  // TbReportMoney,
  // TbUserDollar,
} from "react-icons/tb";
// import { GrDocumentUser } from "react-icons/gr";
import {
  RiBankFill,
  //  RiBankFill,
  RiUserSharedFill,
} from "react-icons/ri";
import { MenuRole } from "@/interface/interface";
import role from "@/assets/images/settings/role.png";
import organization from "@/assets/images/settings/organization.png";
import supplier from "@/assets/images/settings/supplier.png";
import employee from "@/assets/images/settings/employee.png";
import users from "@/assets/images/settings/users.png";
import clients from "@/assets/images/settings/clients.png";
import currency from "@/assets/images/settings/currency.png";
import firm from "@/assets/images/settings/firm.png";
import bank from "@/assets/images/settings/bank.png";
import balance from "@/assets/images/settings/balance.png";
import cashbox from "@/assets/images/settings/cashbox.png";
import expensetype from "@/assets/images/settings/expensetype.png";
import incometype from "@/assets/images/settings/incometype.png";
import director from "@/assets/images/settings/director.png";
import salebonus from "@/assets/images/settings/salebonus.png";
import {
  CrmMain,
  DashboardAll,
  FinanceMain,
  ProductTracking,
  PurchaseMain,
  Report,
  SaleMain,
  Settings,
  WarehouseMain,
} from "./customIcons";
import { IoPricetagSharp } from "react-icons/io5";
interface pesmissionProps {
  TOP: MenuRole[];
  BOTTOM: MenuRole[];
  SETTINGS: MenuRole[];
}
const MENU_PERMISSIONS_LIST: pesmissionProps = {
  TOP: [
    {
      //dashboard
      code: "DROPDOWN",
      dropdown: true,
      dropdownName: "common.dashboard.title",
      linkData: {
        path: "main/dashboard",
      },
      iconName: (
        <div>
          <DashboardAll />
        </div>
      ),
      items: [
        {
          code: "ORGANIZATION_CREATE",
          dropdown: false,
          linkData: {
            path: "dashboardfirst",
            title: "common.dashboard.dashboardWarehouse.title",
          },
          iconName: <MdDashboard />,
          order: permissionList.ORGANIZATION_CREATE,
        },
        {
          code: "ORGANIZATION_CREATE",
          dropdown: false,
          linkData: {
            path: "dashboardsecond",
            title: "common.dashboard.dashboardAll.title",
          },
          iconName: <MdHome />,
          order: permissionList.ORGANIZATION_CREATE,
        },
      ],
    },
    {
      //warehouse
      code: "DROPDOWN",
      dropdown: true,
      dropdownName: "common.warehouses.warehouse.title",
      linkData: {
        path: "main/warehouses",
      },
      iconName: (
        <div>
          <WarehouseMain />
        </div>
      ),
      items: [
        {
          code: "WAREHOUSE_VIEW",
          dropdown: false,
          linkData: {
            path: "warehouse",
            title: "common.warehouses.warehouse.title",
          },
          iconName: <PiWarehouseFill />,
          order: permissionList.WAREHOUSE_CHECKPRODUCT,
        },
        {
          code: "PRODUCTTYPE_VIEW",
          tabCode: "PRODUCT_CODE",
          dropdown: false,
          linkData: {
            path: "product",
            title: "common.warehouses.products.product.title",
          },
          iconName: <AiFillProduct />,
          order: permissionList.PRODUCTTYPE_VIEW,
          items: [
            {
              code: "PRODUCTTYPE_VIEW",
              linkData: {
                path: "products",
                title: "common.warehouses.products.product.title",
              },
              order: permissionList.PRODUCTTYPE_VIEW,
            },
          ],
        },
        {
          code: "PRODUCTTYPE_PRICELIST",
          linkData: {
            path: "price-list",
            title: "common.warehouses.products.priceList.title",
          },
          iconName: <MdPriceCheck />,
          order: permissionList.PRODUCTTYPE_PRICELIST,
        },
      ],
    },
    {
      //finanse
      code: "DROPDOWN",
      dropdown: true,
      dropdownName: "common.finance.title",
      linkData: {
        path: "main/finance",
      },
      iconName: (
        <div>
          <FinanceMain />
        </div>
      ),
      items: [
        {
          code: "CLIENT_VIEW",
          dropdown: false,
          linkData: {
            path: "payment-client",
            title: "common.finance.paymentClient.title",
          },
          iconName: <GiExpense />,
          order: permissionList.EXPENSE_VIEW,
        },
        {
          code: "ENCASHMENT_VIEW",
          dropdown: false,
          linkData: {
            path: "encashment",
            title: "common.finance.encashment.title",
          },
          iconName: <GiExpense />,
          order: permissionList.EXPENSE_VIEW,
        },
        {
          code: "OTHER_COUNTER_PARTY_PAYMENT_VIEW",
          dropdown: false,
          linkData: {
            path: "otherexpense-supplier",
            title: "common.finance.otherExpenseSuppliyer.title",
          },
          iconName: <GiExpense />,
          order: permissionList.EXPENSE_VIEW,
        },
        {
          code: "OTHER_BANK_PAYMENT_VIEW",
          dropdown: false,
          linkData: {
            path: "otherexpense-firm",
            title: "common.finance.otherExpensesFirm.title",
          },
          iconName: <GiExpense />,
          order: permissionList.EXPENSE_VIEW,
        },
        {
          code: "COUNTER_PARTY_TRANSACTION_VIEW",
          dropdown: false,
          linkData: {
            path: "payment-counter-agent",
            title: "common.finance.paymentSupplier.title",
          },
          iconName: <TbCashRegister />,
          order: permissionList.COUNTERPARTY_PAYMENT,
        },
        {
          code: "EXPENSE_VIEW",
          dropdown: false,
          linkData: {
            path: "expense",
            title: "common.finance.expense.title",
          },
          iconName: <GiExpense />,
          order: permissionList.EXPENSE_VIEW,
        },
        {
          code: "INCOME_VIEW",
          dropdown: false,
          linkData: {
            path: "income",
            title: "common.finance.income.title",
          },
          iconName: <GiProfit />,
          order: permissionList.INCOME_VIEW,
        },
      ],
    },
    {
      //sale
      code: "DROPDOWN",
      dropdown: true,
      dropdownName: "common.sale.title",
      linkData: {
        path: "main/sale",
      },
      iconName: (
        <div>
          <SaleMain />
        </div>
      ),
      items: [
        {
          code: "SALE_VIEW",
          dropdown: false,
          linkData: {
            path: "expense-product",
            title: "common.sale.saleClient.title",
          },
          iconName: <RiUserSharedFill />,
          order: permissionList.SALE_VIEW,
        },
        {
          code: "STORE_PROFIT_REPORT_VIEW",
          dropdown: false,
          linkData: {
            path: "store-profit",
            title: "Sotuv foydasi",
          },
          iconName: <GiProfit />,
          order: permissionList.SETTLEMENTREPORT_CLIENT,
        },
        {
          code: "PRODUCT_REVALUATION_VIEW",
          linkData: {
            path: "reassessment",
            title: "common.sale.reassistement.title",
          },
          iconName: <AiFillPayCircle />,
          order: permissionList.PRODUCTTYPE_PRICE,
        },
        {
          code: "MARKUP_PRICE_VIEW",
          linkData: {
            path: "markup-price",
            title: "common.sale.markupprice.title",
          },
          iconName: <IoPricetagSharp />,
          order: permissionList.PRODUCTTYPE_PRICE,
        },
      ],
    },
    {
      //report
      code: "DROPDOWN",
      dropdown: true,
      dropdownName: "common.report.title",
      linkData: {
        path: "main/report",
      },
      iconName: (
        <div>
          <Report />
        </div>
      ),
      items: [
        {
          code: "SETTLEMENT_REPORT_CLIENT_VIEW",
          dropdown: false,
          linkData: {
            path: "reports",
            title: "common.report.client.title",
          },
          iconName: <FaUserCog />,
          order: permissionList.SETTLEMENTREPORT_CLIENT,
        },
        {
          // code: "SETTLEMENTREPORT_COUNTERPARTY",
          code: "SETTLEMENTREPORT_COUNTERPARTY",
          dropdown: false,
          linkData: {
            path: "report-from-supplier",
            title: "common.report.supplier.title",
          },
          iconName: <BiSolidReport />,
          order: permissionList.SETTLEMENTREPORT_COUNTERPARTY,
        },
        {
          code: "CLIENT_DEBT_CREDIT",
          dropdown: false,
          linkData: {
            path: "client-data",
            title: "common.report.clients.title",
          },
          iconName: <FaUsers />,
          order: permissionList.CLIENT_VIEW,
        },
        {
          // code: "SETTLEMENTREPORT_CASHFIRM",
          code: "SETTLEMENTREPORT_CASHFIRM",
          dropdown: false,
          linkData: {
            path: "report-from-finance",
            title: "common.report.cashbox.title",
          },
          iconName: <TbReportMoney />,
          order: permissionList.SETTLEMENTREPORT_CASHFIRM,
        },
        {
          // code: "SETTLEMENTREPORT_CASHFIRM",
          code: "PRODUCT_TURNOVER_REPORT",
          dropdown: false,
          linkData: {
            path: "product-turnover",
            title: "Mahsulot kirim-chiqim hisobot",
          },
          iconName: <FaProductHunt />,
          order: permissionList.SETTLEMENTREPORT_CASHFIRM,
        },
        {
          code: "STORE_PROFIT_REPORT_VIEW",
          dropdown: false,
          linkData: {
            path: "store-balance",
            title: "Magazin balansi",
          },
          iconName: <GiProfit />,
          order: permissionList.SETTLEMENTREPORT_CLIENT,
        },
        {
          code: "SETTLEMENTREPORT_EXPENSE_TYPE",
          dropdown: false,
          linkData: {
            path: "report-expense-type",
            title: "common.report.expenseType.title",
          },
          iconName: <TbReportMoney />,
          order: permissionList.SETTLEMENTREPORT_CASHFIRM,
        },
        {
          code: "STORE_PROFIT_REPORT_VIEW",
          dropdown: false,
          linkData: {
            path: "employee-bonus-from-sale",
            title: "Mijozning sotuvdan bonus-hisoboti",
          },
          iconName: <TbReportMoney />,
          order: permissionList.SETTLEMENTREPORT_CASHFIRM,
        },
        {
          code: "SETTLEMENTREPORT_BANK",
          dropdown: false,
          linkData: {
            path: "report-from-bank",
            title: "common.report.bank.title",
          },
          iconName: <RiBankFill />,
          order: permissionList.SETTLEMENTREPORT_BANK,
        },
        // {
        //   code: "PRODUCT_REVALUATION_DIFFERENCE",
        //   dropdown: false,
        //   linkData: {
        //     path: "product-revaluation",
        //     title: "common.report.productRevaulation.title",
        //   },
        //   iconName: <RiBankFill />,
        //   order: permissionList.SETTLEMENTREPORT_BANK,
        // },
        // {
        //   code: "CURENNCYEXCHANGE_DIFFERENCE",
        //   dropdown: false,
        //   linkData: {
        //     path: "currency-exchange-defference",
        //     title: "common.report.currencyDifference.title",
        //   },
        //   iconName: <RiBankFill />,
        //   order: permissionList.SETTLEMENTREPORT_BANK,
        // },
      ],
    },
    {
      //crm
      code: "DROPDOWN",
      dropdown: true,
      dropdownName: "common.crm.title",
      linkData: {
        path: "main/crm",
      },
      iconName: (
        <div>
          <CrmMain />
        </div>
      ),
      items: [
        {
          code: "EMPLOYEE_ATTENDENCE_VIEW",
          dropdown: false,
          linkData: {
            path: "employee-attendance",
            title: "common.crm.employeeAttendance.title",
          },
          iconName: <FaClipboardUser />,
          order: permissionList.ORGANIZATION_VIEW,
        },
        // {
        //   code: "MONTHLYCOLLECTIONPLAN_VIEW",
        //   dropdown: false,
        //   linkData: {
        //     path: "gap-analize",
        //     title: "common.crm.gapAnalize.title",
        //   },
        //   iconName: <FaClipboardUser />,
        //   order: permissionList.ORGANIZATION_VIEW,
        // },
        // {
        //   code: "EMPLOYEE_ABSENCE_VIEW",
        //   dropdown: false,
        //   linkData: {
        //     path: "employee-absence",
        //     title: "common.crm.employeeAbsence.title",
        //   },
        //   iconName: <FaUser />,
        //   order: permissionList.ORGANIZATION_VIEW,
        // },
      ],
    },
    {
      //purchase
      code: "DROPDOWN",
      dropdown: true,
      dropdownName: "common.purchase.title",
      linkData: {
        path: "main/purchase",
      },
      iconName: (
        <div>
          <PurchaseMain />
        </div>
      ),
      items: [
        {
          code: "ROLE_VIEW",
          dropdown: false,
          linkData: {
            path: "monthly-bonus",
            title: "Harid bonus",
          },
          iconName: <FaBinoculars />,
          order: permissionList.SETTLEMENTREPORT_CLIENT,
        },
        {
          code: "COMEPRODUCT_VIEW",
          dropdown: false,
          linkData: {
            path: "income-product",
            title: "common.purchase.productIncome.title",
          },
          iconName: <FaCartShopping />,
          order: permissionList.PURCHASE_VIEW,
        },
        {
          code: "PURCHASE_VIEW",
          dropdown: false,
          linkData: {
            path: "purchases",
            title: "common.purchase.purchases.title",
          },
          iconName: <BiPurchaseTag />,
          order: permissionList.PURCHASE_VIEW,
        },
        // {
        //   code: "RETURN_PRODUCT_TO_SUPPLIER",
        //   linkData: {
        //     path: "return/counteragent",
        //     title: "common.purchase.returnSupplier.title",
        //   },
        //   iconName: <MdAccountBalanceWallet />,

        //   order: permissionList.RETURN_PRODUCT_TO_SUPPLIER,
        // },
        // {
        //   code: "RETURN_PRODUCT_FROM_CLIENT",
        //   linkData: {
        //     path: "return/client",
        //     title: "common.purchase.returnClient.title",
        //   },
        //   iconName: <MdAccountBalanceWallet />,
        //   order: permissionList.RETURN_PRODUCT_FROM_CLIENT,
        // },
      ],
    },
    {
      //product tracking
      code: "PRODUCTTABLE_INVESTIGATE",
      dropdown: false,
      linkData: {
        path: "main/product-tracking",
        title: "common.productTracking.title",
      },
      iconName: <ProductTracking />,
      order: permissionList.PRODUCTTABLE_INVESTIGATE,
    },
  ],
  BOTTOM: [
    {
      code: "SETTINGS",
      linkData: {
        path: "main/settings",
        title: "common.settings.title",
      },
      iconName: (
        <div>
          <Settings />
        </div>
      ),
      order: permissionList.SETTINGS,
    },
  ],
  SETTINGS: [
    {
      code: "ROLE_VIEW",
      linkData: {
        path: "roles",
        title: "common.settings.role.title",
        img: role,
        description:
          "Foydalanuvchilarning huquqlari va tizimdagi rollarini boshqarish.",
      },
      iconName: <FaUserCog fontSize={30} />,
      order: permissionList.ROLE_VIEW,
    },
    {
      code: "ORGANIZATION_VIEW",
      linkData: {
        path: "organization",
        title: "common.settings.organization.title",
        img: organization,
        description:
          "Tashkilotlarni ro‘yxatga olish, tahrirlash va ularning faoliyatini boshqarish.",
      },
      iconName: <BsBuildingFillGear fontSize={30} />,
      order: permissionList.ORGANIZATION_VIEW,
    },
    {
      code: "DIRECTOR_VIEW",
      linkData: {
        path: "director",
        title: "common.settings.director.title",
        img: director,
        description: "common.settings.director.description",
      },
      iconName: <BsBuildingFillGear fontSize={30} />,
      order: permissionList.ORGANIZATION_VIEW,
    },
    {
      code: "COUNTERPARTY_VIEW",
      linkData: {
        path: "supplier",
        title: "common.settings.supplier.title",
        img: supplier,
        description:
          "Mahsulot yetkazib beruvchilarni qo‘shish va ularning ma’lumotlarini boshqarish.",
      },
      iconName: <MdRealEstateAgent fontSize={30} />,
      order: permissionList.COUNTERPARTY_VIEW,
    },
    {
      code: "EMPLOYEE_VIEW",
      linkData: {
        path: "staff",
        title: "common.settings.employee.title",
        img: employee,
        description:
          "Tashkilot hodimlarini qo‘shish, tahrirlash va ularni boshqarish.",
      },
      iconName: <FaUserPlus fontSize={30} />,
      order: permissionList.USER_VIEW,
    },
    {
      code: "SALE_BONUS_FOR_EMPLOYEE_VIEW",
      linkData: {
        path: "sale-bonus",
        title: "common.settings.saleBonus.title",
        img: salebonus,
        description: "common.settings.saleBonus.description",
      },
      iconName: <BsBuildingFillGear fontSize={30} />,
      order: permissionList.ORGANIZATION_VIEW,
    },
    {
      code: "USER_VIEW",
      linkData: {
        path: "user",
        title: "common.settings.user.title",
        img: users,
        description:
          "Tizimdagi barcha foydalanuvchilarni ro‘yxatga olish va boshqarish.",
      },
      iconName: <FaBuildingUser fontSize={30} />,
      order: permissionList.USER_VIEW,
    },
    {
      code: "CLIENT_VIEW",
      linkData: {
        path: "clients",
        title: "common.settings.clients.title",
        img: clients,
        description:
          "Mijozlar ro‘yxatini yuritish va ularning ma’lumotlarini boshqarish.",
      },
      iconName: <FaUserFriends fontSize={30} />,
      order: permissionList.CLIENT_VIEW,
    },
    {
      code: "CLIENT_VIEW",
      linkData: {
        path: "bonus-for-products",
        title: "Mahsulotlarga bonus biriktish",
        img: clients,
        description:
          "Mijozlar ro‘yxatini yuritish va ularning ma’lumotlarini boshqarish.",
      },
      iconName: <FaUserFriends fontSize={30} />,
      order: permissionList.CLIENT_VIEW,
    },
    {
      code: "CURENNCYEXCHANGE_VIEW",
      linkData: {
        path: "currency",
        img: currency,
        description:
          "Valyutalarni va ularning kurslarini qo‘shish hamda yangilash.",
        title: "common.settings.currency.title",
      },
      iconName: <AiFillDollarCircle fontSize={30} />,
      order: permissionList.CURENNCYEXCHANGE_VIEW,
    },
    {
      code: "PRODUCTCATEGORY_VIEW",
      linkData: {
        path: "category",
        title: "common.settings.productCategory.title",
      },
      iconName: <BiSolidCategory fontSize={30} />,
      order: permissionList.PRODUCTCATEGORY_VIEW,
    },
    {
      code: "BANK_VIEW",
      linkData: {
        path: "firm",
        img: firm,
        description:
          "Tizimda faoliyat yurituvchi firmalarni qo‘shish va boshqarish.",
        title: "common.settings.firm.title",
      },
      iconName: <FaBitcoin fontSize={30} />,
      order: permissionList.FIRM_VIEW,
    },
    {
      code: "BANK_VIEW",
      linkData: {
        path: "bank",
        img: bank,
        description:
          "Banklar ro‘yxatini yuritish va ularning ma’lumotlarini qo‘shish va o'zgartirish.",
        title: "common.settings.bank.title",
      },
      iconName: <BiSolidBank fontSize={30} />,
      order: permissionList.BANK_VIEW,
    },
    {
      code: "TRANSACTION_TYPE_VIEW",
      linkData: {
        path: "expense-type",
        img: expensetype,
        description:
          "Chiqimlar uchun kategoriya (tur)larni yaratish va boshqarish.",
        title: "common.settings.expenseType.title",
      },
      iconName: <GiExpense fontSize={30} />,
      order: permissionList.EXPENSETYPE_VIEW,
    },
    {
      code: "TRANSACTION_TYPE_VIEW",
      linkData: {
        path: "income-type",
        img: incometype,
        description:
          "Kirimlar uchun kategoriya (tur)larni yaratish va boshqarish.",
        title: "common.settings.incomeType.title",
      },
      iconName: <GiProfit fontSize={30} />,
      order: permissionList.INCOMETYPE_VIEW,
    },
    {
      code: "FOR_TABS",
      tabCode: "BALANCE_DEFAULT_CODE",
      linkData: {
        path: "default-balance",
        img: balance,
        description:
          "Firma, bank, mijoz va boshqa elementlarning boshlang‘ich balanslarini kiritish va boshqarish.",
        title: "common.settings.defaultBalance.title",
      },
      iconName: <FaScaleUnbalanced fontSize={30} />,
      order: permissionList.BALANCE_VIEW,
      items: [
        {
          code: "REMAINDER_BALANCE_VIEW",
          linkData: {
            path: "counter-agent",
            title: "common.settings.defaultBalance.supplier.title",
          },
          iconName: <FaUserCog fontSize={20} />,
          order: permissionList.DEBTFROMCOUNTERPARTY_VIEW,
        },
        {
          code: "REMAINDER_BALANCE_VIEW",
          linkData: {
            path: "farm",
            title: "common.settings.defaultBalance.firm.title",
          },
          iconName: <FaUserCog fontSize={20} />,
          order: permissionList.FIRMBALANCE_VIEW,
        },
        {
          code: "REMAINDER_BALANCE_VIEW",
          linkData: {
            path: "client",
            title: "common.settings.defaultBalance.client.title",
          },
          iconName: <FaUserCog fontSize={20} />,
          order: permissionList.CLIENTREMAINDER_VIEW,
        },
        {
          code: "REMAINDER_BALANCE_VIEW",
          linkData: {
            path: "cash",
            title: "common.settings.defaultBalance.cashbox.title",
          },
          iconName: <FaUserCog fontSize={20} />,
          order: permissionList.CLIENTREMAINDER_VIEW,
        },
      ],
    },
    {
      code: "WAREHOUSE_VIEW",
      linkData: {
        path: "warehouse",
        title: "common.settings.warehouse.title",
      },
      iconName: <FaScaleUnbalanced fontSize={30} />,
      order: permissionList.WAREHOUSE_VIEW,
    },
    {
      code: "CASHBOX_VIEW",
      linkData: {
        path: "cashbox",
        img: cashbox,
        description:
          "Kassalarni yaratish, tahrirlash va ularning pul harakatini boshqarish.",
        title: "common.settings.cashbox.title",
      },
      iconName: <BsCashCoin fontSize={30} />,
      order: permissionList.CASHBOX_VIEW,
    },
    {
      code: "MONTHLYCOLLECTIONPLAN_VIEW",
      linkData: {
        path: "gap-analize",
        title: "common.settings.managerPlan.title",
      },
      iconName: <BsCashCoin fontSize={30} />,
      order: permissionList.CASHBOX_VIEW,
    },
    {
      code: "EMPLOYEE_ABSENCE_VIEW",
      linkData: {
        path: "work-schedule",
        title: "common.settings.workSchedule.title",
      },
      iconName: <BsCashCoin fontSize={30} />,
      order: permissionList.CASHBOX_VIEW,
    },
  ],
};

export default MENU_PERMISSIONS_LIST;
