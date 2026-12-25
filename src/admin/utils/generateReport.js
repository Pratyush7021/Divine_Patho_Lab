
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export const generateReport = async ({
  templatePages,
  patient,
  results,
  fileName = "Patient-Report.pdf",
}) => {
  try {
    const finalPdf = await PDFDocument.create();

    const font = await finalPdf.embedFont(StandardFonts.Helvetica);

    for (const pageConfig of templatePages) {
      const response = await fetch(pageConfig.url);

      if (!response.ok) {
        throw new Error(`Unable to load ${pageConfig.url}`);
      }

      const templateBytes = await response.arrayBuffer();
      const templatePdf = await PDFDocument.load(templateBytes);

      const copiedPages = await finalPdf.copyPages(
        templatePdf,
        templatePdf.getPageIndices()
      );

      copiedPages.forEach((page, pageIndex) => {
        finalPdf.addPage(page);

        const currentPage = finalPdf.getPage(
          finalPdf.getPageCount() - 1
        );

        const { height } = currentPage.getSize();

        const fields = pageConfig.fields || [];

        fields.forEach((field) => {
          let value = "";

          if (field.source === "patient") {
            value = patient[field.key] ?? "";
          } else if (field.source === "results") {
            value = results[field.key] ?? "";
          } else if (field.source === "static") {
            value = field.value ?? "";
          }

          if (value === "") return;

          const fontSize = field.size || 10;

          currentPage.drawText(String(value), {
            x: field.x,
            y: height - field.y - fontSize,
            size: fontSize,
            font,
            color: rgb(0, 0, 0),
            maxWidth: field.maxWidth,
          });
        });
      });
    }

    const pdfBytes = await finalPdf.save();

    const blob = new Blob([pdfBytes], {
      type: "application/pdf",
    });

    const pdfUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = fileName;
    link.click();

    return {
      success: true,
      blob,
      url: pdfUrl,
    };
  } catch (error) {
    console.error("Report generation error:", error);

    return {
      success: false,
      message: error.message,
    };
  }
};
