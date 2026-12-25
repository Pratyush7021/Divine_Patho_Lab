
import LabCategoryPage from "./LabCategoryPage";
import { labCategories } from "../data/labs";

const Clinic = () => {
  return (
    <LabCategoryPage
      category="clinic"
      title="Clinic"
      labs={labCategories.clinic.labs}
    />
  );
};

export default Clinic;
