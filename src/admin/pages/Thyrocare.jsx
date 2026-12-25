
import LabCategoryPage from "./LabCategoryPage";
import { labCategories } from "../data/labs";

const Thyrocare = () => {
  return (
    <LabCategoryPage
      category="thyrocare"
      title="Thyrocare"
      labs={labCategories.thyrocare.labs}
    />
  );
};

export default Thyrocare;
