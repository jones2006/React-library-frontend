// import { useSelector } from 'react-redux';
// import { Navigate } from 'react-router-dom';

// function AdminRoute({ children, authChecked }) {
//   const { userData } = useSelector((state) => state.user);

//   if (!authChecked) return null;

//   if (!userData || userData.role !== "admin") {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }

// export default AdminRoute;
