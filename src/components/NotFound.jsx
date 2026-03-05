import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="container_notfound">
      <h1 style={{ marginBottom: "0px" }}>404 | Page Not Found!.</h1>
      
      
      <button  className="get-started-btn" onClick={() => navigate("/")}>
        Goto HomePage
      </button>
    </div>
  );
};

export default NotFound;