import { Injectable } from "@angular/core";
import { AuthService, UserRole } from "./auth.service";

export interface MenuPermissions {
  // Master permissions
  canViewLedger: boolean;
  canViewCategory: boolean;
  canViewProduct: boolean;
  canViewCustomer: boolean;
  canViewEmployee: boolean;
  canViewMachine: boolean;
  canViewTransport: boolean;
  canViewCustomerPrice: boolean;
  canViewBrand: boolean;
  canViewUser: boolean;
  canViewEnquiry: boolean;
  canViewFollowup: boolean;
  canViewPayment: boolean;

  // Transaction permissions
  canViewPurchase: boolean;
  canViewPurchaseReturn: boolean;
  canViewSale: boolean;
  canViewSaleReturn: boolean;
  // Dispatch Quotation permissions
  canViewQuotation: boolean;
  canViewDispatchQuotation: boolean;
  canViewPendingItem: boolean;

  // Employee permissions
  canViewEmployeeWithdraw: boolean;
  canViewAttendance: boolean;
  canViewAllAttendance: boolean;

  // Other permissions
  canViewEmployeeOrder: boolean;
  canViewBatch: boolean;
  canViewProductQuantityReport: boolean;
  canViewUdharKhata: boolean;
}

@Injectable({
  providedIn: "root"
})
export class RoleService {
  constructor(private authService: AuthService) {}

  getMenuPermissions(): MenuPermissions {
    const userRoles = this.authService.getUserRoles();

    // Default permissions - all false
    const defaultPermissions: MenuPermissions = {
      canViewLedger: false,
      canViewCategory: false,
      canViewProduct: false,
      canViewCustomer: false,
      canViewEmployee: false,
      canViewMachine: false,
      canViewTransport: false,
      canViewCustomerPrice: false,
      canViewBrand: false,
      canViewUser: false,
      canViewEnquiry: false,
      canViewFollowup: false,
      canViewPayment: false,
      canViewPurchase: false,
      canViewPurchaseReturn: false,
      canViewSale: false,
      canViewSaleReturn: false,
      canViewQuotation: false,
      canViewPendingItem: false,
      canViewDispatchQuotation: false,
      canViewEmployeeWithdraw: false,
      canViewAttendance: false,
      canViewAllAttendance: false,
      canViewEmployeeOrder: false,
      canViewBatch: false,
      canViewProductQuantityReport: false,
      canViewUdharKhata: false
    };

    // ADMIN - Full access to everything
    if (userRoles.includes(UserRole.ADMIN)) {
      return {
        canViewLedger: true,
        canViewCategory: true,
        canViewProduct: true,
        canViewCustomer: true,
        canViewEmployee: true,
        canViewMachine: true,
        canViewTransport: true,
        canViewCustomerPrice: true,
        canViewBrand: true,
        canViewUser: true,
        canViewEnquiry: true,
        canViewFollowup: true,
        canViewPayment: true,
        canViewPurchase: true,
        canViewPurchaseReturn: true,
        canViewSale: true,
        canViewSaleReturn: true,
        canViewQuotation: true,
        canViewPendingItem: true,
        canViewDispatchQuotation: true,
        canViewEmployeeWithdraw: true,
        canViewAttendance: true,
        canViewAllAttendance: true,
        canViewEmployeeOrder: true,
        canViewBatch: true,
        canViewProductQuantityReport: true,
        canViewUdharKhata: true
      };
    }

    if (userRoles.includes(UserRole.SALES_AND_MARKETING)) {
      return {
        canViewLedger: true,
        canViewCategory: true,
        canViewProduct: true,
        canViewCustomer: true,
        canViewEmployee: true,
        canViewMachine: true,
        canViewTransport: true,
        canViewCustomerPrice: true,
        canViewBrand: true,
        canViewUser: true,
        canViewEnquiry: true,
        canViewFollowup: true,
        canViewPayment: true,
        canViewPurchase: true,
        canViewPurchaseReturn: true,
        canViewSale: true,
        canViewSaleReturn: true,
        canViewQuotation: true,
        canViewPendingItem: true,
        canViewDispatchQuotation: true,
        canViewEmployeeWithdraw: true,
        canViewAttendance: true,
        canViewAllAttendance: true,
        canViewEmployeeOrder: true,
        canViewBatch: true,
        canViewProductQuantityReport: true,
        canViewUdharKhata: true
      };
    }

    // SALES_AND_MARKETING - Sales focused permissions
    if (userRoles.includes(UserRole.SALES_AND_MARKETING)) {
      return {
        canViewLedger: true,
        canViewCategory: true,
        canViewProduct: true,
        canViewCustomer: true,
        canViewEmployee: false,
        canViewMachine: false,
        canViewTransport: true,
        canViewCustomerPrice: true,
        canViewBrand: true,
        canViewUser: false,
        canViewEnquiry: true,
        canViewFollowup: true,
        canViewPayment: true,
        canViewPurchase: true,
        canViewPurchaseReturn: true,
        canViewSale: true,
        canViewSaleReturn: true,
        canViewQuotation: true,
        canViewPendingItem: true,
        canViewDispatchQuotation: true,
        canViewEmployeeWithdraw: false,
        canViewAttendance: false,
        canViewAllAttendance: false,
        canViewEmployeeOrder: false,
        canViewBatch: true,
        canViewProductQuantityReport: true,
        canViewUdharKhata: true
      };
    }

    // DEALER - Dealer specific permissions
    if (userRoles.includes(UserRole.DEALER)) {
      return {
        canViewLedger: true,
        canViewCategory: false,
        canViewProduct: false,
        canViewCustomer: false,
        canViewEmployee: false,
        canViewMachine: false,
        canViewTransport: false,
        canViewCustomerPrice: false,
        canViewBrand: false,
        canViewUser: false,
        canViewEnquiry: false,
        canViewFollowup: false,
        canViewPayment: false,
        canViewPurchase: true,
        canViewPurchaseReturn: true,
        canViewSale: true,
        canViewSaleReturn: true,
        canViewQuotation: true,
        canViewPendingItem: true,
        canViewDispatchQuotation: true,
        canViewEmployeeWithdraw: false,
        canViewAttendance: false,
        canViewAllAttendance: false,
        canViewEmployeeOrder: false,
        canViewBatch: false,
        canViewProductQuantityReport: true,
        canViewUdharKhata: true
      };
    }

    // DISPATCH - Dispatch focused permissions
    if (userRoles.includes(UserRole.DISPATCH)) {
      return {
        canViewLedger: true,
        canViewCategory: true,
        canViewProduct: true,
        canViewCustomer: true,
        canViewEmployee: false,
        canViewMachine: false,
        canViewTransport: true,
        canViewCustomerPrice: true,
        canViewBrand: true,
        canViewUser: false,
        canViewEnquiry: false,
        canViewFollowup: false,
        canViewPayment: false,
        canViewPurchase: false,
        canViewPurchaseReturn: false,
        canViewSale: false,
        canViewSaleReturn: false,
        canViewQuotation: false,
        canViewPendingItem: false,
        canViewDispatchQuotation: true,
        canViewEmployeeWithdraw: false,
        canViewAttendance: false,
        canViewAllAttendance: false,
        canViewEmployeeOrder: false,
        canViewBatch: true,
        canViewProductQuantityReport: true,
        canViewUdharKhata: true
      };
    }

    // HR - Human Resources permissions
    if (userRoles.includes(UserRole.HR)) {
      return {
        canViewLedger: true,
        canViewCategory: false,
        canViewProduct: false,
        canViewCustomer: false,
        canViewEmployee: true,
        canViewMachine: false,
        canViewTransport: false,
        canViewCustomerPrice: false,
        canViewBrand: false,
        canViewUser: false,
        canViewEnquiry: false,
        canViewFollowup: false,
        canViewPayment: false,
        canViewPurchase: false,
        canViewPurchaseReturn: false,
        canViewSale: false,
        canViewSaleReturn: true,
        canViewQuotation: false,
        canViewPendingItem: false,
        canViewDispatchQuotation: false,
        canViewEmployeeWithdraw: true,
        canViewAttendance: true,
        canViewAllAttendance: true,
        canViewEmployeeOrder: false,
        canViewBatch: false,
        canViewProductQuantityReport: true,
        canViewUdharKhata: true
      };
    }

    // REPORTER - Limited viewing permissions
    if (userRoles.includes(UserRole.REPORTER)) {
      return {
        canViewLedger: true,
        canViewCategory: true,
        canViewProduct: true,
        canViewCustomer: true,
        canViewEmployee: false,
        canViewMachine: false,
        canViewTransport: false,
        canViewCustomerPrice: false,
        canViewBrand: false,
        canViewUser: false,
        canViewEnquiry: false,
        canViewFollowup: false,
        canViewPayment: false,
        canViewPurchase: false,
        canViewPurchaseReturn: false,
        canViewSale: false,
        canViewSaleReturn: false,
        canViewQuotation: false,
        canViewPendingItem: false,
        canViewDispatchQuotation: false,
        canViewEmployeeWithdraw: false,
        canViewAttendance: false,
        canViewAllAttendance: false,
        canViewEmployeeOrder: false,
        canViewBatch: false,
        canViewProductQuantityReport: true,
        canViewUdharKhata: true
      };
    }

    // Return default permissions if no recognized roles
    return defaultPermissions;
  }

  // Helper methods for menu visibility
  hasMasterMenuItems(): boolean {
    const permissions = this.getMenuPermissions();
    return permissions.canViewLedger || permissions.canViewCategory ||
           permissions.canViewProduct ||
           permissions.canViewCustomer ||
           permissions.canViewEmployee ||
           permissions.canViewMachine ||
           permissions.canViewTransport ||
           permissions.canViewBrand ||
           permissions.canViewUser ||
           permissions.canViewEnquiry ||
           permissions.canViewFollowup ||
           permissions.canViewPayment;
  }

  hasTransactionMenuItems(): boolean {
    const permissions = this.getMenuPermissions();
    return permissions.canViewPurchase || permissions.canViewSale || permissions.canViewUdharKhata;
  }

  hasDispatchQuotationMenuItems(): boolean {
    const permissions = this.getMenuPermissions();
    return permissions.canViewQuotation || permissions.canViewDispatchQuotation || permissions.canViewPendingItem;
  }

  hasEmployeeMenuItems(): boolean {
    const permissions = this.getMenuPermissions();
    return permissions.canViewEmployeeWithdraw ||
           permissions.canViewAttendance ||
           permissions.canViewAllAttendance;
  }
}
