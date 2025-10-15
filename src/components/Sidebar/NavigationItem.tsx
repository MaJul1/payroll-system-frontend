import "../../../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import "./NavigationItem.css";

interface Props {
  active?: boolean;
}

const NavigationItem = (props: Props) => {
  let activeClassName = "text-body-emphasis";

  if (props.active) {
    activeClassName = "text-white bg-primary";
  }

  return (
    <>
      <a
        className={
          "navigationItem d-flex align-items-center pt-1 pb-1 ps-2 rounded text-decoration-none " +
          activeClassName
        }
      >
        <i className="bi bi-speedometer2 me-2"></i>
        <p className="m-0">Dashboard</p>
      </a>
    </>
  );
};

export default NavigationItem;
