
import LabCategoryPage from "./LabCategoryPage";
import { labCategories } from "../data/labs";

const DrLal = () => {
  return (
    <LabCategoryPage
      category="drlal"
      title="Dr. Lal"
      labs={labCategories.drlal.labs}
    />
  );
};

export default DrLal;
