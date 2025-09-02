import api from "BaseApp/API";
import customerAPI from "BaseApp/CustomerAPI";
import { API } from "constant/service";

/** CUSTOMER RELATED INFORMATION */
export const getCustomers = params => customerAPI.POST(API.GET_CUSTOMERS, params);
export const getCustomerOverview = (params) => customerAPI.GET(API.CUSTOMER_OVERVIEW + params);
export const getCustomerOrdersInvoices = (params) => customerAPI.GET(API.CUSTOMER_ORDERS_INVOICES + params);
export const getCustomerServicesLinks = (params) => customerAPI.GET(API.CUSTOMER_SERVICES_LINKS + params);
export const getCustomerLatestOrderId = (params) => customerAPI.GET(API.CUSTOMER_LATEST_ORDER_ID + '?' + params);
export const updateCustomerOrderId = (params) => api.POST(API.UPDATE_CUSTOMER_ORDER_ID, params); 
