import React, { Fragment, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrumb from "CommonModule/Breadcrumb";
import CommonIcon from "CommonModule/CommonIcon";
import CustomersDetailsCollaps from "./CustomersDetailsCollaps";
import ContactsDatasCard from "./ContactsDatasCard";
import { createColumnHelper } from "@tanstack/react-table";
import TableCollaps from "./TableCollaps";
import {
  useCustomerOverview,
  useCustomerOrders,
  useCustomerServicesLinks,
} from "../../../hooks/useCustomer";
import dayjs from "dayjs";
import { colorCodeCardName } from "CommonModule/ColorCode";
import { DATA_FIELD } from "./TableDataField";
import ToolStatus from "./ToolStatus";
import LogoAvatarShowLetter from "CommonModule/LogoAvatarShowLetter";

const CustomersDetails = () => {
  const navId = useParams();
  const [activeTab, setActiveTab] = useState("customersOverview");
  const columnHelper = createColumnHelper();
  const [
    customerOverviewInfo,
    { getCustomerOverviewInfo },
  ] = useCustomerOverview();
  const [
    customerOrdersInvoices,
    { getCustomerOrdersInvoices },
  ] = useCustomerOrders();
  const [
    customerServicesLinks,
    { getCustomerServicesLinks },
  ] = useCustomerServicesLinks();
  /** GET CUSTOMER OVERVIEW DEATAILS */
  useEffect(() => {
    getCustomerOverviewInfo(navId.id);
    getCustomerOrdersInvoices(navId.id);
    getCustomerServicesLinks(navId.id);
  }, [navId]);

  const [overviewData, setOverviewData] = useState(
    customerOverviewInfo?.data[0]?.customerOverview
  );
  const servicesLinks = customerServicesLinks?.data;
  const genaralData = customerOverviewInfo?.data[0];
  const customerOverview = customerOverviewInfo?.data[0]?.customerOverview;
  const customerContactDetail = customerOverviewInfo?.data[0]?.contactDetail;
  const customerLatestOrder = customerOverviewInfo?.data[0]?.latestOrder;

  /** GET CUSTOMER DEATAILS */
  useEffect(() => {
    if (
      customerOverviewInfo?.data?.length >= 0 &&
      customerOverviewInfo?.data[0]?.customerOverview !== null
    ) {
      const customerDetailsData = DATA_FIELD?.customerDetails?.map((d) => {
        // eslint-disable-next-line array-callback-return
        let valueSet;
        if (d.isDateFormat) {
          valueSet = customerOverviewInfo?.data[0]?.customerOverview[d?.value]
            ? dayjs(
                customerOverviewInfo?.data[0]?.customerOverview[d?.value]
              ).format(d.isDateFormat)
            : "N/A";
        } else {
          valueSet = customerOverviewInfo?.data[0]?.customerOverview[d?.value]
            ? customerOverviewInfo?.data[0]?.customerOverview[d?.value]
            : "N/A";
        }
        return { name: d?.name, value: valueSet };
      });
      setOverviewData(customerDetailsData);
    } else {
      setOverviewData([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerOverviewInfo?.data, customerOverviewInfo?.data?.length >= 0]);

  /** ON CLICKING OVERVIEW TAB - SHOW ACTIVE */
  const handleOverview = () => {
    setActiveTab("customersOverview");
  };
  /** ON CLICKING Calendar TAB - SHOW ACTIVE */
  const handleCalendar = () => {
    setActiveTab("customersCalendar");
  };

  /** ON CLICKING Contacts TAB - SHOW ACTIVE */
  const handleContacts = () => {
    setActiveTab("customersContacts");
  };

  /** ON CLICKING Orders Invoices TAB - SHOW ACTIVE */
  const handleOrdersInvoices = () => {
    setActiveTab("customersOrdersInvoices");
  };

  /** ON CLICKING Services/Links TAB - SHOW ACTIVE */
  const handleServicesLinks = () => {
    setActiveTab("customersServicesLinks");
  };

  /** ON CLICKING Services/Links TAB - SHOW ACTIVE */
  const handleDocuments = () => {
    setActiveTab("customersDocuments");
  };
  const overViewCollapsDatas = [
    {
      title: "Customer Timeline",
      class: "customer-timeline",
      id: "cus01",
      table: "nohead",
      childData: [],
    },
    {
      title: "Customer Details",
      class: "customer-details",
      id: "cus02",
      table: "nohead",
      childData: overviewData ? overviewData : [],
    },
    {
      title: "Common Data",
      class: "customer-commondata",
      id: "cus03",
      table: "nohead",
      childData: DATA_FIELD?.commonFieldData ? DATA_FIELD?.commonFieldData : [],
    },
  ];
  const contactsDeatils = customerContactDetail?.map((c) => {
    return {
      name: c?.firstname + " " + c?.lastname,
      email: c?.email,
      phoneNumber: c?.phone,
      fax: c?.fax,
    };
  });

  /** TABLE COLUMNS */
  const customToolsColumns = [
    columnHelper.accessor("servicename", {
      header: "Services",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("toolstatus", {
      header: "Tool Status",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("packageowned", {
      header: "Package Owned",
      cell: (info) => <PackageOwned data={info?.row?.original} />,
    }),
    columnHelper.accessor("support", {
      header: "Support",
      cell: (info) => info.getValue(),
      class: "department-col",
    }),
    columnHelper.accessor("estimatedelivery", {
      header: "Delivery",
      cell: (info) => <Estimatedelivery data={info?.row?.original} />,
    }),
    columnHelper.accessor("linkname", {
      header: "Links",
      cell: (info) => <LinksName data={info?.row?.original} />,
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("comment", {
      header: "Comments",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("toolcenter", {
      header: "Tool center",
      cell: (info) => <ToolCenter data={info?.row?.original} />,
    }),
  ];

  const toolsMap = new Map();
  const uniqueToolsData = servicesLinks?.customerorderedtools?.map((tool) => {
    const { servicename } = tool;

    if (toolsMap.has(servicename)) {
      // Duplicate found, set toolName to an empty string
      return { ...tool, servicename: "" };
    } else {
      // Add unique toolName to the map
      toolsMap.set(servicename, true);
      return tool;
    }
  });

  const servicesLinksCollapsDatas = [
    {
      title: "Customer ordered tools",
      class: "customer-ordered-tools",
      id: "serv02",
      table: "head",
      childData: {
        head: customToolsColumns,
        tddata: uniqueToolsData,
      },
    },
    {
      title: "Premium package included but not ordered",
      class: "customer-premium-package",
      id: "serv01",
      table: "notable",
      childData: servicesLinks.customernotorderedtools,
    },
  ];

  /** delivery date formating */
  const Estimatedelivery = ({ data }) => {
    return (
      <>
        {data?.estimatedelivery
          ? dayjs(data?.estimatedelivery).format("DD/MM/YYYY")
          : "--"}
      </>
    );
  };

  /** Icon Show Package Owned Yes/No */
  const PackageOwned = ({ data }) => {
    return (
      <div className="package-owned">
        <span className={data?.packageowned == true ? "icon-success-tick" : "icon-cross-mark"} title="tickGreen">
          {data?.packageowned == true && (
            <><span className="path1"></span>
            <span className="path2"></span></>
          )}
        </span>
      </div>
    );
  };

  /** Icon Show Tool Center is Available/Not */
  const ToolCenter = ({ data }) => {
    return (
      <div className="tool-center">
        {data?.toolcenter !== "" && data?.toolcenter == true && (
          <span className={"icon-success-tick"} title="tickGreen">
            <span className="path1"></span>
            <span className="path2"></span>
          </span>
        )}
      </div>
    );
  };
  const LinksName = ({ data }) => {
    return (
      <>
        {data?.linkname !== "" && data?.linkname !== null && (
          <a
            href={data?.url?.toString()}
            className="tool-linkname"
            target="_blank"
          >
            {data?.linkname + " (" + (data?.shortlanguage).toUpperCase() + ")"}
          </a>
        )}
      </>
    );
  };
  const temp = colorCodeCardName?.filter(
    (c) =>
      c.name ==
      customerOverview?.customername
        .replace(/([0-9_ -]+)/, "")
        .slice(0, 1)
        .toLowerCase()
  )[0];

  return (
    <Fragment>
      <div className="customers-body-content">
        <Breadcrumb
          customTitle={{ name: genaralData?.customername, urlPath: "" }}
          isParamExist="true"
        />
        <div className="customers-data-flex">
          <div className="customers-data-flex__col1">
            {genaralData && (
              <LogoAvatarShowLetter
                genaralData={genaralData}
                profileName={"customername"}
                outerClassName={"logo-img"}
                innerClassName={"customerName"}
              ></LogoAvatarShowLetter>
            )}
          </div>
          <div className="customers-data-flex__col2">
            <div className="customers-data-flex__col2--innerflex--col1">
              <h4 className="customers--heading">
                {genaralData?.customername}
              </h4>
              <button className="tools-center">
                <CommonIcon name={"toolCenter"} alt="" /> Open Tools Center
              </button>
            </div>
            <div className="customers-data-flex__col2--innerflex--col2">
              <h5 className="latest-order">
                <span className="td-1">Latest Order</span>{" "}
                <span className="td-2">:</span>{" "}
                <span className="td-3">
                  {genaralData?.customerid}
                  {customerLatestOrder?.customerorderid ? "-" : ""}
                  {customerLatestOrder?.customerorderid}
                </span>
              </h5>
              <p className="created">
                <span className="td-1">Created</span>{" "}
                <span className="td-2">:</span>{" "}
                <span className="td-3">
                  {dayjs(customerLatestOrder?.created).format("DD MMM YYYY")}{" "}
                  {customerLatestOrder?.username}
                </span>
              </p>
              <div className="inner-flex">
                <div className="inline-flex">
                  {customerLatestOrder && (
                    <ToolStatus tdata={customerLatestOrder} />
                  )}
                </div>
              </div>
              {customerLatestOrder?.priority && (
                <div className="inner-flex">
                  <div className="inline-flex">
                    <p className="priority">
                      <span className="td-1">Priority</span>{" "}
                      <span className="td-2">:</span>{" "}
                      <span className="td-3">
                        {customerLatestOrder?.priority
                          ? customerLatestOrder?.priority
                          : ""}
                      </span>
                    </p>
                  </div>
                  <button
                    className="view-all-orders"
                    onClick={handleOrdersInvoices}
                  >
                    View All Orders
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="customers-info">
        <div className="customers-data-btns">
          <button
            className={`customers-overview ${
              activeTab === "customersOverview" ? "active" : ""
            }`}
            onClick={handleOverview}
          >
            {" "}
            Overview
          </button>
          <button
            className={`customers-calendar ${
              activeTab === "customersCalendar" ? "active" : ""
            }`}
            onClick={handleCalendar}
          >
            Calendar
          </button>
          <button
            className={`customers-overview ${
              activeTab === "customersContacts" ? "active" : ""
            }`}
            onClick={handleContacts}
          >
            {" "}
            Contacts{" "}
          </button>
          <button
            className={`customers-ordersinvoices ${
              activeTab === "customersOrdersInvoices" ? "active" : ""
            }`}
            onClick={handleOrdersInvoices}
          >
            Orders & Invoices
          </button>
          <button
            className={`customers-serviceslinks ${
              activeTab === "customersServicesLinks" ? "active" : ""
            }`}
            onClick={handleServicesLinks}
          >
            Services/Links
          </button>
          <button
            className={`customers-documents ${
              activeTab === "customersDocuments" ? "active" : ""
            }`}
            onClick={handleDocuments}
          >
            Documents
          </button>
        </div>
        {activeTab === "customersOverview" && overviewData && (
          <div className="customers-overview">
            <h6 className="subscription-dtl">
              Subscription Details &#160;<span>:</span>&#160;{" "}
              {customerOverview?.packagename
                ? customerOverview?.packagename
                : ""}
            </h6>
            <h6 className="subscription-prd">
              Subscription period &#160;&#160;<span>:</span>&#160;{" "}
              {customerOverview?.subscriptionstartdate &&
                customerOverview?.subscriptionenddate &&
                dayjs(customerOverview?.subscriptionstartdate).format(
                  "DD MMM YYYY"
                ) +
                  " - " +
                  dayjs(customerOverview?.subscriptionenddate).format(
                    "DD MMM YYYY"
                  )}
              {customerOverview?.packagename == null &&
                "No subscription Please create one!"}{" "}
              {<button>Modify</button>}
            </h6>
            {/* <p className="services-page">
              If you want to see all this customer services go to Customer
              Services page.
            </p> */}
            {overViewCollapsDatas && (
              <CustomersDetailsCollaps cardsData={overViewCollapsDatas} />
            )}
          </div>
        )}
        {activeTab === "customersCalendar" && (
          <div className="customers-calendar">Calendar</div>
        )}
        {activeTab === "customersContacts" && (
          <div className="customers-contacts">
            {contactsDeatils && (
              <ContactsDatasCard contactsDatas={contactsDeatils} />
            )}
          </div>
        )}
        {activeTab === "customersOrdersInvoices" && (
          <div className="customers-ordersInvoices">
            {customerOrdersInvoices?.data.length > 0 && (
              <TableCollaps orderData={customerOrdersInvoices?.data[0]} />
            )}
            {customerOrdersInvoices?.data.length == 0 && (
              <h6 className={"ordersInvoices-no-found"}>No Data Found</h6>
            )}
          </div>
        )}
        {activeTab === "customersServicesLinks" && (
          <div className="customers-servicesLinks">
            {servicesLinksCollapsDatas && (
              <CustomersDetailsCollaps
                cardsData={servicesLinksCollapsDatas}
              ></CustomersDetailsCollaps>
            )}
          </div>
        )}
        {activeTab === "customersDocuments" && (
          <div className="customers-documents">Documents/Links</div>
        )}
      </div>
    </Fragment>
  );
};

export default CustomersDetails;
