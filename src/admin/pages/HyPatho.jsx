
import LabCategoryPage from "./LabCategoryPage";
import { labCategories } from "../data/labs";

const HyPatho = () => {
  return (
    <LabCategoryPage
      category="hypatho"
      title="Hy Patho Lab"
      labs={labCategories.hypatho.labs}
    />
  );
};

export default HyPatho;
