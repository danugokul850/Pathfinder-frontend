// import { motion } from 'framer-motion';

// const Button = ({ children, variant = 'primary', loading = false, className = '', ...props }) => {
//   const variants = {
//     primary: 'btn-primary shadow-lg shadow-primary/20',
//     outline: 'btn-outline',
//     ghost: 'btn-ghost',
//     error: 'btn-error'
//   };

//   return (
//     <motion.button 
//       whileHover={{ scale: 1.02 }}
//       whileTap={{ scale: 0.98 }}
//       className={`btn normal-case font-bold ${variants[variant]} ${className}`}
//       disabled={loading}
//       {...props}
//     >
//       {loading ? <span className="loading loading-spinner"></span> : children}
//     </motion.button>
//   );
// };

// export default Button;
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  loading = false,
  className = '',
  type = 'button',   // ✅ important default
  ...props
}) => {
  const variants = {
    primary: 'btn-primary shadow-lg shadow-primary/20',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
    error: 'btn-error'
  };

  return (
    <motion.button
      type={type}   // ✅ explicitly set type
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`btn normal-case font-bold ${variants[variant]} ${className}`}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <span className="loading loading-spinner"></span>
      ) : (
        children
      )}
    </motion.button>
  );
};

export default Button;