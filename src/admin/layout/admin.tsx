import AnhAdmin from "../../assets/anhadmin.jpg";

const AdminChung = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundImage: `url(${AnhAdmin})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        borderRadius: "6px",
      }}
    ></div>
  );
};

export default AdminChung;
