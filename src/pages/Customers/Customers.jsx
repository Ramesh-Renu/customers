import React, { Fragment, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SelectDropDown from "CommonModule/SelectDropDown";
import CommonIcon from "CommonModule/CommonIcon";
import LogoAvatarShowLetter from "CommonModule/LogoAvatarShowLetter";
import {
  useIndustry,
  useCustomerType,
  useCustomerRegion,
  usePackage,
} from "BaseApp/useMaster";
import { useCustomer } from "hooks/useCustomer";
import appConstants from "CommonModule/Constant/Common";
import { useDispatch, useSelector } from "react-redux";
import { filterData, resetFilter } from "store/slice/customerFilter";

const Customers = () => {

  /** VARIABLES & STATE DECLARATION */
  const [data, setDatas] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  /** REDUX STATE DATA */
  const [industryList] = useIndustry();
  const [customerTypeList] = useCustomerType();
  const [customerRegionList, getCustomerRegion] = useCustomerRegion();
  const [packageList] = usePackage();
  const [customerList, { getCustomerData }] = useCustomer();

  /** DEFAULT PAGE SIZE & OFFSET */
  const [pageOffSet, setPageOffSet] = useState(appConstants.pageOffSet);
  const [submitFlag, updateSubmitFlag] = useState(false);
  const [hasReachedBottom, setHasReachedBottom] = useState(false);
  const [searchFlag, setSearchFlag] = useState(false);
  const { data: paramData, filterParam, showFilter } = useSelector(
    (state) => state.customerFilter
  );
  const [params, setParams] = useState({ paramData });
  const checkKey = "pagesize";
  const [breadcrumFilter, setBreadcrumFilter] = useState(false);
  const [resetFlag, setResetFlag] = useState(false);

  /** FILTERED DATA */
  const [filteredParams, setFilteredParams] = useState(filterParam);
  const [companySearch, setCompanySearch] = useState(()=> (filterParam.searchtext) ? filterParam.searchtext : "");
  const [regionType, setRegionType] = useState(()=> (filterParam.marketid) ? filterParam.marketid : []);
  const [industryType, setIndustryType] = useState(()=> (filterParam.industryid) ? filterParam.industryid : []);
  const [customerType, setCustomerType] = useState(()=> (filterParam.customertypeid) ? filterParam.customertypeid : []);
  const [packageType, setPackageType] = useState(()=> (filterParam.packageid) ? filterParam.packageid : []);

  
  /** INITIAL STATE */
  useEffect(() => {
    if (checkKey in paramData) {
      setBreadcrumFilter(true);
      setDatas(customerList?.data);
      setSearchFlag(true);
      setParams(paramData);
      dispatch(filterData({ data: paramData, filterParam: filteredParams }));
    } else {
      setBreadcrumFilter(false);
      setDatas(customerList?.data);
    }
  }, [customerList]);

  useEffect(() => {
    if (customerRegionList?.data?.length == 0) {
      getCustomerRegion();
    } else return;
  }, []);

  /** FILTER SELECTION */
  const handleCompanySearch = (e) => {
    setCompanySearch(e.target.value);
    const { searchtext, ...restParams } = filteredParams;
    setFilteredParams(e.target.value ? { ...restParams, searchtext: e.target.value } : restParams);
  };
  const handleChangeRegionType = (e) => {
    let marketParam = [];
    e.map((val, key) => {
      marketParam.push(val.marketid);
    });
    setRegionType(marketParam);
    const { marketid, ...restParams } = filteredParams;
    setFilteredParams(e.length > 0 ? { ...restParams, marketid: e } : restParams);
  };
  const handleChangeIndustryType = (e) => {
    let industryParam = [];
    e.map((val, key) => {
      industryParam.push(val.industryid);
    });
    setIndustryType(industryParam);
    const { industryid, ...restParams } = filteredParams;
    setFilteredParams(e.length > 0 ? { ...restParams, industryid: e } : restParams);
  };
  const handleChangeCustomerType = (e) => {
    let customerTypeParam = [];
    e.map((val, key) => {
      customerTypeParam.push(val.typeid);
    });
    setCustomerType(customerTypeParam);
    const { customertypeid, ...restParams } = filteredParams;
    setFilteredParams(e.length > 0 ? { ...restParams, customertypeid: e } : restParams);
  };
  const handleChangePackageType = (e) => {
    let packageParam = [];
    e.map((val, key) => {
      packageParam.push(val.packageid);
    });
    setPackageType(packageParam);
    const { packageid, ...restParams } = filteredParams;
    setFilteredParams(e.length > 0 ? { ...restParams, packageid: e } : restParams);
  };
  
  const getCompanyData = (e) => {
    navigate(`/customers/customersdetails/${e}`);
  };

  /** HANDLE SCROLL - START  */
  const bottomReached = () => {
    return (
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 10
    );
  };
  const handleScroll = () => {
    if (bottomReached()) {
      setPageOffSet((prevPageOffSet) => prevPageOffSet + 1);
    }
  };
  /** HANDLE SCROLL - END  */

  /** DEBOUNCE TECHNIQUE TO AVOID REPEATED API CALL ON SCROLL - START */
  const debounce = (func, delay) => {
    let debounceTimer;
    return function () {
      const context = this;
      const args = arguments;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => func.apply(context, args), delay);
    };
  };

  const debouncedScroll = debounce(handleScroll, 200);

  useEffect(() => {
    window.addEventListener("scroll", debouncedScroll);
    return () => {
      window.removeEventListener("scroll", debouncedScroll);
    };
  }, [debouncedScroll]);

  /** DEBOUNCE - END  */

  /** TRIGGER API CALL WHEN OFFSET VALUE CHANGES  */
  useEffect(() => {
    if (searchFlag) {
      const tempParams = { ...params, offsetno: pageOffSet };
      triggerAPICall(tempParams);
    } else {
      if(!showFilter){
        // Fetch data without search filter when searchFlag is false
        const tempParams = {
          offsetno: pageOffSet,
          pagesize: appConstants.pageSize,
        };
        triggerAPICall(tempParams);
      }
    }
  }, [pageOffSet, searchFlag, params]);

  /** APPLY SEARCH - START  */
  const applySearchFilter = (e) => {
    if (e.type == "click" || e.key === "Enter") {
      updateSubmitFlag(true);
      setPageOffSet(appConstants.pageOffSet);
      // TRIGGER API CALL WITH UPDATED PARAM
      let tempParams = {
        pagesize: appConstants.pageSize,
        offsetno: appConstants.pageOffSet,
        ...(companySearch.length > 0 && { searchtext: companySearch }),
        ...(regionType.length > 0 && { marketid: (showFilter && filteredParams?.marketid)? filteredParams?.marketid.map((id)=> id.marketid ) : regionType }),
        ...(industryType.length > 0 && { industryid: (showFilter && filteredParams?.industryid)? filteredParams?.industryid.map((id)=> id.industryid ) : industryType }),
        ...(customerType.length > 0 && { customertypeid: (showFilter && filteredParams?.customertypeid)? filteredParams?.customertypeid.map((id)=> id.typeid ) : customerType }),
        ...(packageType.length > 0 && { packageid: (showFilter && filteredParams?.packageid)? filteredParams?.packageid.map((id)=> id.packageid ) : packageType }),
      };
      setParams(tempParams);
      setSearchFlag(true);
      dispatch(filterData({ data: tempParams, filterParam: filteredParams }));
    }
  };
  /** APPLY SEARCH - END  */

  /** RESET SEARCH FILTER  */
  const resetSearchFilter = (e) => {
    if (searchFlag) {
      setCompanySearch("");
      setRegionType([]);
      setIndustryType([]);
      setCustomerType([]);
      setPackageType([]);
      setPageOffSet(appConstants.pageOffSet);
      setSearchFlag(false);
      setResetFlag(true);
      setFilteredParams([]);
      dispatch(resetFilter());
    }
  };

  /** API FUNCTION - REDUX */
  const triggerAPICall = (params) => {
    getCustomerData(params).then((res) => {
      updateSubmitFlag(false);
      if (!res) {
        setHasReachedBottom(true);
      }
    });
  };
  
  const clearSelected = ({ props, state, methods }) => {
    if (resetFlag) {
      methods.clearAll();
      setResetFlag(false);
    }
  };

  useEffect(()=>{
    setFilteredParams(filterParam)
  },[filterParam])

  return (
    <Fragment>
      <div className="company">
        <div className="company__header">
          <h4>Customers</h4>
          {/* <div className="company__header-right">
            <div className="search-ticket">
              <input
                className="search-input"
                placeholder="Search"
                type="text"
                // disabled={}
                // onChange={memberSearchTable}
              />
              <img className="search-icon" src={searchIcon} alt="searchIcon" />
            </div> */}
            {/* <button className="add-company-btn" tabIndex="1">Add Company +</button> */}
          {/* </div> */}
        </div>
        <div className="company__filter">
          <div className="company__filter-left">
            <div className="search-ticket">
              <input
                className="search-input"
                placeholder="Search"
                type="text"
                value={companySearch}
                // disabled={}
                onChange={handleCompanySearch}
                onKeyDown={(e) => applySearchFilter(e)}
              />
              <CommonIcon className="search-icon" name={'searchIcon'} alt="searchIcon" onClick={(e)=>applySearchFilter(e)}/>
            </div>
            {customerRegionList.data && regionType && (
              <SelectDropDown
                multi={true}
                options={customerRegionList.data}
                labelField="marketname"
                valueField="marketid"
                values={regionType}
                searchable={true}
                onChange={handleChangeRegionType}
                placeholder={"Choose Region"}
                className="search-filter"
                disabled={customerRegionList.length === 0 ? true : false}
                optionType="checkbox"
                clearable={true}
                clearRenderer={clearSelected}
              />
            )}
            {/* INDUSTRY */}
            <SelectDropDown
              multi={true}
              options={industryList.data}
              labelField="industryname"
              valueField="industryid"
              values={industryType}
              searchable={true}
              onChange={handleChangeIndustryType}
              placeholder={"Select Industry"}
              className="search-filter"
              disabled={industryList.length === 0 ? true : false}
              optionType="checkbox"
              clearable={true}
              clearRenderer={clearSelected}
            />

            {/* TYPE */}
            <SelectDropDown
              multi={true}
              options={customerTypeList.data}
              labelField="type"
              valueField="typeid"
              values={customerType}
              searchable={false}
              onChange={handleChangeCustomerType}
              placeholder={"Select Type"}
              className="search-filter"
              disabled={customerTypeList.length === 0 ? true : false}
              optionType="checkbox"
              clearable={true}
              clearRenderer={clearSelected}
            />

            {/* PACKAGE */}
            <SelectDropDown
              multi={true}
              options={packageList.data}
              labelField="packagename"
              valueField="packageid"
              values={packageType}
              searchable={false}
              onChange={handleChangePackageType}
              placeholder={"Select Package"}
              className="search-filter"
              disabled={packageList.length === 0 ? true : false}
              optionType="checkbox"
              clearable={true}
              clearRenderer={clearSelected}
            />
          </div>
          <div className="company__filter-right">
            <button
              type="submit"
              className={`form-submit ${(companySearch.length > 0 || regionType.length > 0 || industryType.length > 0 || customerType.length > 0 || packageType.length > 0) && 'active'}`}
              onClick={(e) => applySearchFilter(e)}
            >
              Search
            </button>
            <button
              type="button"
              className="form-reset"
              onClick={resetSearchFilter}
            >
              Reset
            </button>
          </div>
        </div>
        <div className="company__packages">
          <div className="company__packages-right">
            {packageList &&
              packageList.data.map((val, key) => {
                return (
                  <button key={key} value={val.packagename.toLowerCase()}>
                    <span
                      className={
                        `icon-ir-` +
                        val.packagename.toLowerCase().replace(/\s/g, "-")
                      }
                    ></span>{" "}
                    {val.packagename}
                  </button>
                );
              })}
          </div>
        </div>
        <div className="company__listing">
          {data &&
            data.map((val, key) => {
              return (
                <div
                  className="company__listing__container"
                  onClick={() => getCompanyData(val.id)}
                  onKeyPress={() => getCompanyData(val.id)}
                  key={key}
                  tabIndex={0}
                >
                  <div className="company__listing__container-info">
                    {/* <span
                      className="logo"
                      style={
                        val?.logo == null && {
                          backgroundColor: temp
                            ? temp.color
                            : colorCodeCardName[1].color,
                        }
                      }
                    >
                      <span>
                        {(val?.logo && (
                          <img src={val.logo} alt="company-logo" />
                        )) || (
                          <span className="no-img">
                            {" "}
                            {firstTwoLetter}
                           </span>
                        )}
                      </span>
                    </span> */}
                    <LogoAvatarShowLetter genaralData={val}  profileName={"name"} outerClassName={"logo"} innerClassName={"no-img"}></LogoAvatarShowLetter>
                    {val.package && (
                      <span className="package--indicator">
                        <span
                          className={
                            `ir-` +
                            val.package.toLowerCase().replace(/\s/g, "-")
                          }
                        >
                          <span
                            className={
                              `icon-ir-` +
                              val.package.toLowerCase().replace(/\s/g, "-")
                            }
                          ></span>
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="company__listing__container-package">
                    <p className="company-name">{val.name}</p>
                    <p className="location">
                      <CommonIcon className="location--Icon" name={'locationIcon'} alt=""/>{" "}
                      {val.market}
                    </p>
                    <p>
                      Industry: <span>{val.industry}</span>
                    </p>
                  </div>
                </div>
              );
            })}

          {!customerList?.loading &&
            customerList?.data?.length == 0 &&
            !submitFlag && <h1 className="no-record"> No records found</h1>}
        </div>
      </div>
    </Fragment>
  );
};

export default Customers;
