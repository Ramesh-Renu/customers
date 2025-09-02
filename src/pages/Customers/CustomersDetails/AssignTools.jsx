import React, { Fragment } from "react";
import CommonIcon from "CommonModule/CommonIcon";

const AssignTools = () => {
  const assingName =()=>{
    
  }
  return (
    <Fragment>
      <div className="selectDate">
        <input className={"selectDate-input"} placeholder="Select Date" />
        <CommonIcon className={"selectDate-icon"} name={"assignCalendar"} alt={"calendarIcon"} />
      </div>
      <div className="assign-flex">
        <div className="assign-flex-box">
          <h6 className="toolsName">
            <span className="tool-name">Share Graph Cross Platform</span>{" "}
            {<button className={`toolsName--assigned`}>Assigned</button>}
          </h6>
          <p className="startedby">Started by 25/07/2023</p>
          <input className="assigned-name" value={"Albert Paco"} disabled={true} />
        </div>
        <div className="assign-flex-box">
          <h6 className="toolsName">
            <span className="tool-name">
              Company Announcement (News, Releases)
            </span>{" "}
            {<button className={`toolsName--assigned`}>Assigned</button>}
          </h6>
          <p className="startedby">Started by 25/07/2023</p>
          <input className="assigned-name" value={"Albert Paco"} readOnly disabled={true} />
        </div>
        <div className="assign-flex-box">
          <h6 className="toolsName">
            <span className="tool-name">Subscription Centre</span>{" "}
            {<button className={`toolsName--unassigned`}>unassigned</button>}
          </h6>
          <p className="startedby">Started by 25/07/2023</p>
          <input className="assigned-name" value={"Unassigned"} onChange={assingName} />
        </div>
        <div className="assign-flex-box">
          <h6 className="toolsName">
            <span className="tool-name">Company Announcements Ticker</span>{" "}
            {<button className={`toolsName--assigned`}>Assigned</button>}
          </h6>
          <p className="startedby">Started by 25/07/2023</p>
          <input className="assigned-name" value={"Albert Paco"} readOnly disabled={true} />
        </div>
      </div>
    </Fragment>
  );
};

export default AssignTools;
