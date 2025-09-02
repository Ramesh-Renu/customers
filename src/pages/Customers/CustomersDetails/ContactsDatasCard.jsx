import React, { useEffect } from "react";
import CommonIcon from "CommonModule/CommonIcon";
import { colorCodeCardName } from "CommonModule/ColorCode";

const ContactsDatasCard = ({ contactsDatas }) => {
  
  return (
    <>
      {(contactsDatas.length > 0) ? (
        <div className="name-cards">
          {contactsDatas.map((data, i) => {
            const nameColor = colorCodeCardName?.filter(
              (c) => c.name == data?.name?.replace(/([0-9_ -]+)/,"").slice(0, 1).toLowerCase()
            )[0];
            const firstLetter = data?.name?.slice(0, 1);
            return (
              <div className="name-card" key={i}>
                <h4 className="name-field">
                  {data?.name && (
                    <>
                      <span
                        className="name-firstletter"
                        style={{
                          backgroundColor: nameColor ? nameColor.color : "",
                        }}
                      >
                        {firstLetter}
                      </span>{" "}
                      <span className="fullname">{data?.name}</span>
                    </>
                  )}
                </h4>
                <p className="email">
                  <CommonIcon name={"emailIcon"} alt="emailIcon" />{" "}
                  {data?.email ? data?.email : "--"}
                </p>
                <p className="phone-number">
                  <CommonIcon name={"phoneIcon"} alt="phoneIcon" />{" "}
                  {data?.phoneNumber ? data?.phoneNumber : "--"}
                </p>
                <p className="fax-number">
                  <CommonIcon name={"printerIcon"} alt="printerIcon" />{" "}
                  {data?.fax ? data?.fax : "--"}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <h6 className={"contact-no-found"}>No contact found</h6>
      )}
    </>
  );
};

export default ContactsDatasCard;
