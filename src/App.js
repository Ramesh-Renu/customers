import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import "styles/index.scss";

const Customers = React.lazy(() => import("./pages/Customers/Customers"));
const CustomersDetails = React.lazy(() => import("./pages/Customers/CustomersDetails/CustomersDetails"));

const App = () => {

  return (
    <Suspense>
      <Routes>
        <Route path="customers" element={<Customers />}/>    
        <Route path="customersdetails" element={<CustomersDetails />}/>
      </Routes>
    </Suspense>
  );
};

export default App;
