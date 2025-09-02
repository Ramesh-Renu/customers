import React, { useState, Fragment } from "react";
import CommonIcon from "CommonModule/CommonIcon";
import SelectDropDown from "CommonModule/SelectDropDown";
import dayjs from "dayjs";
import PopupModal from "CommonModule/PopupModal";
import AssignTools from "./AssignTools";

const TableCollaps = ({ orderData }) => {
  const [filterQuery, setFilterQuery] = useState("");
  const [filteredInvoices, setFilteredInvoices] = useState(orderData.orders);
  const [showData, setshowData] = useState("");
  const [noData, setNoData] = useState(false);
  const [showToolData, setShowToolData] = useState(false);
  const [showAssign, setShowAssign] = useState(false);

  const handleOnShow = (e) => {
    let teamName = e;
    let show = showToolData ? !showToolData : false;
    const nameCheck = showData;
    if (nameCheck === teamName) {
      show = show ? !show : true;
      setShowToolData(show);
      setshowData(teamName);
    }
    orderData?.orders.forEach((team) => {
      if (team.orderid === teamName) {
        show = show ? !showToolData : true;
        setShowToolData(show);
        setshowData(team.orderid);
      } else {
        return;
      }
    });
  };
  const handleFilterChange = (e) => {
    setFilterQuery(e.target.value);
    filterInvoices(e.target.value);
  };
  const tableHeader = [
    {
      orderid: "orderid",
      orderpriority: "orderpriority",
      salesname: "Sales Person",
      subscription: "Subscription",
      subscriptionstatus: "Subscription Status",
      action: "Action",
      invoicestatus: "Invoice Generated",
      comments: "Comments",
    },
  ];
  const toolHeader = [
    {
      servicesname: "servicesname",
      workstatus: "Status",
      deliverydate: "Delivery Date",
      supportuser: "Support",
      finalSpec: "Final Specs",
      toolcreated: "toolcreated",
    },
  ];
  const filterInvoices = (query) => {
    const filteredOrders = orderData.orders.filter((order) => {
      const salesNameMatch = order.salesname
        .toLowerCase()
        .includes(query.toLowerCase());
      const filteredOrderDetails = order.orderdetails.filter((detail) =>
        detail.servicesname.toLowerCase().includes(query.toLowerCase())
      );
      return salesNameMatch || filteredOrderDetails.length > 0;
    });

    const value = filteredOrders.filter((c) => c.orderdetails.length > 0);
    if (value?.length === 0) {
      setNoData(true);
      setShowToolData(false);
    } else {
      setNoData(false);
      setshowData(value[0]?.orderid);
    }
    setFilteredInvoices(filteredOrders);
  };
  const handleChangeFilter = () => {};
  const closeModal = () => {
    setShowAssign(false);
  };
  const showPopup = () => {
    setShowAssign(true);
  };
  return (
    <>
      <div className="filter-options">
        <div className="search-ticket">
          <input
            className="search-input"
            placeholder="Search Tools, Sales Person"
            value={filterQuery}
            disabled={orderData.orders?.length === 0 ? true : false}
            onChange={handleFilterChange}
          />
          <CommonIcon className="search-icon" name={"searchIcon"} alt="searchIcon" />
        </div>
        <SelectDropDown
          multi={true}
          options={[]}
          labelField="name"
          valueField="regionId"
          values={[]}
          searchable={false}
          onChange={handleChangeFilter}
          placeholder={"Filter by"}
          className="search-filter"
          disabled={filteredInvoices.length === 0 ? true : false}
        />
      </div>
      <table className="ordersInvoices-table">
        <tbody>
          {filteredInvoices.map((td, i) => (
            <Fragment key={i}>
              {td?.orderdetails?.length > 0 && (
                <>
                  <tr id={td?.orderid}>
                    <td
                      className={`collaps-icon`}
                      onClick={() => handleOnShow(td?.orderid)}
                      onKeyPress={() => handleOnShow(td?.orderid)}
                      tabIndex={0}
                    >
                      <span
                        className={`icon-chevron-thin-down${
                          showData == td?.orderid && showToolData
                            ? " showDataIcon"
                            : ""
                        }`}
                      ></span>
                    </td>
                    {tableHeader?.map((h, i) => {
                      const priorityVal = td[h?.orderpriority]
                        .toString()
                        .toLowerCase();
                      return (
                        <Fragment key={i}>
                          <td className={"invoice-header"}>
                            {orderData?.customerid + "-" + td[h?.orderid]}
                          </td>
                          <td className={"priority-header"}>
                            <span className={priorityVal}>
                              {(priorityVal == "delivered" && (
                                <span className="icon-success-tick" title="userImage">
                                  <span className="path1"></span>
                                  <span className="path2"></span>
                                </span>
                              )) ||
                                td[h?.orderpriority]}
                            </span>
                          </td>
                          <td className={"sales-person"}>{h?.salesname}</td>
                          <td className={"subscription"}>{h?.subscription}</td>
                          <td className={"subscription-status"}>
                            {h?.subscriptionstatus}
                          </td>
                          <td className={"action"}>{h?.action}</td>
                          <td className={"invoice-status"}>
                            {h?.invoicestatus}
                          </td>
                          <td className={"comments"}>{h?.comments}</td>
                        </Fragment>
                      );
                    })}
                  </tr>
                  <tr
                    className={`bolded-td${
                      showData == td?.orderid && showToolData
                        ? " border-none"
                        : ""
                    }`}
                  >
                    <td></td>
                    <td className={"invoice-date"}>
                      {dayjs(td?.ordercreated).format("DD/MM/YYYY")}
                    </td>
                    <td className={"priority"}></td>
                    <td className={"sales-person-value"}>{td?.salesname}</td>
                    <td className={"subscription"}>
                      {dayjs(td?.subscriptionstartdate).format("DD/MM/YYYY")} -{" "}
                      {dayjs(td?.subscriptionenddate).format("DD/MM/YYYY")}
                    </td>
                    <td className={"sales-status-value"}>
                      {td?.subscriptionStatus ? td?.subscriptionStatus : "--"}
                    </td>
                    <td className={"action-value"} /*onClick={showPopup}*/>
                      {td?.action}
                    </td>
                    <td className={"invoice-status-value"}>
                      {td?.invoicestatus == true ? "Yes" : "No"}
                    </td>
                    <td className={"comments-value"}>
                      {td?.comments ? td?.comments : "-----"}
                    </td>
                  </tr>
                </>
              )}
              {showData == td?.orderid &&
                showToolData &&
                td?.orderdetails.map((t, i) => {
                  return (
                    <Fragment key={"tr" + i}>
                      <tr
                        className={`tools-owned${i == 0 ? " first-child" : ""}`}
                      >
                        {toolHeader?.map((h, o) => {
                          return (
                            <Fragment key={o + "t"}>
                              <td className={"tool-name"} colSpan={3}>
                                {t?.servicesname}
                              </td>
                              <td className={"tool-status"}>{h.workstatus}</td>
                              <td className={"tool-deliveryDate"}>
                                {h?.deliverydate}
                              </td>
                              <td className={"tool-supportMember"} colSpan={2}>
                                {h?.supportuser}
                              </td>
                              <td className={"tool-finalSpec"} colSpan={2}>
                                {h?.finalSpec}
                              </td>
                            </Fragment>
                          );
                        })}
                      </tr>
                      <tr
                        className={`tools-owned${
                          i == td?.orderdetails?.length - 1
                            ? " border-none"
                            : ""
                        }`}
                        key={"tr" + i + 3}
                      >
                        <td className={"tool-name-value"} colSpan={3}>
                          {t?.toolcreated
                            ? "Created by " +
                              dayjs(t?.toolcreated).format("DD/MM/YYYY")
                            : ""}
                        </td>
                        <td className={"tool-status-value"}>{t.workstatus}</td>
                        <td className={"tool-deliveryDate-value"}>
                          {t?.deliverydate
                            ? dayjs(t?.deliverydate).format("DD/MM/YYYY")
                            : "--"}
                        </td>
                        <td className={"tool-supportMember-value"} colSpan={2}>
                          {t?.supportuser}
                        </td>
                        <td className={"tool-finalSpec-value"} colSpan={2}>
                          {t?.finalSpec}
                        </td>
                      </tr>
                    </Fragment>
                  );
                })}
            </Fragment>
          ))}
          {noData && (
            <tr>
              <td colSpan={"9"}>
                <h4 className="search-message">
                No such "Tools / Sales Person" Name Exist
                </h4>
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {showAssign && (
        <PopupModal
          closeModal={closeModal}
          headerText={"Assign Order"}
          children={<AssignTools />}
          customClass={"assignTools-popup"}
        />
      )}
    </>
  );
};

export default TableCollaps;
