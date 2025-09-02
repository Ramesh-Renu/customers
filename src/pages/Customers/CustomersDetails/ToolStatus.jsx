import React from "react";

const ToolStatus = ({tdata}) => {
  const regex = /\((\d)+\)/;

  return (
    <p className="status">
      <span className="td-1">Status</span> <span className="td-2">:</span>
      <span className="td-3">
        {tdata?.delivered && (
          <span className="deliverd-count">
            {(tdata?.delivered).replace(regex, "")}
            <b>{(tdata?.delivered).replace("Delivered ", "")}</b>
          </span>
        )}
        {tdata?.notstarted && (
          <span className="not-Started">
            {(tdata?.notstarted).replace(regex, "")}
            <b>{(tdata?.notstarted).replace("Not Started ", "")}</b>
          </span>
        )}
        {tdata?.online && (
          <span className="deliverd-count">
            {(tdata?.online).replace(regex, "")}
            <b>{(tdata?.online).replace("Online ", "")}</b>
          </span>
        )}
        {tdata?.cancelled && (
          <span className="not-Started">
            {(tdata?.cancelled).replace(regex, "")}
            <b>{(tdata?.cancelled).replace("Cancelled ", "")}</b>
          </span>
        )}
        {tdata?.trialapproved && (
          <span className="deliverd-count">
            {(tdata?.trialapproved).replace(regex, "")}
            <b>{(tdata?.trialapproved).replace("Trial approved ", "")}</b>
          </span>
        )}
        {tdata?.trialready && (
          <span className="deliverd-count">
            {(tdata?.trialready).replace(regex, "")}
            <b>{(tdata?.trialready).replace("Trial ready ", "")}</b>
          </span>
        )}
      </span>
    </p>
  );
};

export default ToolStatus;
