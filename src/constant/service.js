export const API = {
  
  /** CUSTOMER */
  GET_CUSTOMERS: "/api/CustomerManagement/customers",
  CUSTOMER_OVERVIEW: "/api/CustomerManagement/customers/id?customerid=",
  CUSTOMER_ORDERS_INVOICES: "/api/CustomerManagement/orders/id?customerid=",
  CUSTOMER_SERVICES_LINKS: "/api/CustomerManagement/servicelink/id?customerid=",
  CUSTOMER_LATEST_ORDER_ID: "api/TicketManagement/customerlatestorderid",
  UPDATE_CUSTOMER_ORDER_ID: "api/TicketManagement/updatecustomerorderid",
};