import React, { Fragment, useState } from "react";
import CollapsibleCard from "CommonModule/CollapsibleCard";
import Table from "./Table";
import { classNames } from "@euroland/libs";

const CustomersDetailsCollaps = ({ cardsData}) => {
  const [showData, setshowData] = useState("");
  const handleOnShow = (e) => {
    setshowData(e);
  };

  return cardsData.map((d) => {
    return (
      <CollapsibleCard
        children={
          <CustomerDatas
            data={d?.childData}
            tableType={d?.table}
            tabelData={d?.childData?.tddata}
            tabelHeader={d?.childData?.head}
            tabHeader={d?.title}
          />
        }
        className={d?.class}
        label={d?.title ? d?.title : ""}
        id={d?.id}
        key={d?.id}
        show={showData == d?.id ? true : false}
        onClick={() => handleOnShow(d.id)}
      ></CollapsibleCard>
    );
  });
};

export default CustomersDetailsCollaps;

export function CustomerDatas({ data, tabelHeader, tabelData, tableType, tabHeader }) {
  const [globalFilter, setGlobalFilter] = useState("");
  let dataLength;
  if(data?.length > 8) {
    dataLength = parseInt((data?.length)/2);
  } else {
    dataLength = data?.length;
  }
  return (
    <Fragment>
      {(!tabelHeader && !tabelData && data && tableType == "nohead") && (
        <div className="customer-details-contet">
          <div className="customer-details-contet--col1">
            <table className="customer-details-table">
              <tbody>
                {data.length >0 && data !== null && data.map((d,i) => {
                  if(i < dataLength) {
                  return <tr key={i}>
                    <td className="customer-field">{d.name}</td>
                    <td className="custom-field-dividend">{":"}</td>
                    <td className="customer-field-value">{d.value}</td>
                    </tr>
                    }
                })}
              </tbody>
            </table>
          </div>
          <div className="customer-details-contet--col2">
          <table className="customer-details-table">
              <tbody>
                {data.length >0 && data !== null && data.map((d,i) => {
                  if(i >= dataLength) {
                  return <tr key={i}>
                    <td className="customer-field">{d.name}</td>
                    <td className="custom-field-dividend">{":"}</td>
                    <td className="customer-field-value">{d.value}</td>
                    </tr>
                  }
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {(tabelHeader && tabelData && tableType == "head") && (
        <>
        {tabelData.length > 0 &&
        <Table
          columns={tabelHeader}
          columnData={tabelData}
          globalFilter={globalFilter}
          setFilter={setGlobalFilter}
          className={classNames("customer__table")}
        />
      }
        {tabelData.length == 0 && <h5 className="data-heading">No data found</h5>}
        </>
      ) }
      {(!tabelHeader && !tabelData && data.length == 0) && (
        <h5 className="data-heading">No data found</h5>
      )}
       {(!tabelHeader && !tabelData && data.length >0 && data !== null && tableType == "notable") && (
          data.map((t)=>{
          return <p>{t.servicename}</p>
          })
       )}
    </Fragment>
  );
}
