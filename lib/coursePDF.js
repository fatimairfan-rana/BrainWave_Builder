import jsPDF from "jspdf";

export function generateCoursePdf(layout, action = "download", filename = "course.pdf") {
  if (!layout) return;
  const doc = new jsPDF();
  let y = 10;

  const title = layout.courseName || layout["Course Name"] || "Course";
  const description = layout.description || layout["Description"];
  const chapters = layout.chapters || layout["Chapters"];
  const videos = layout.videos || layout.youtubeVideos || [];

  doc.setFontSize(16);
  doc.text(title, 10, y);
  y += 8;

  if (description) {
    doc.setFontSize(11);
    const descLines = doc.splitTextToSize(String(description), 180);
    doc.text(descLines, 10, y);
    y += descLines.length * 6 + 4;
  }

  if (Array.isArray(chapters) && chapters.length > 0) {
    doc.setFontSize(13);
    doc.text("Chapters:", 10, y);
    y += 6;
    doc.setFontSize(11);
    chapters.forEach((ch, index) => {
      if (y > 270) {
        doc.addPage();
        y = 10;
      }
      const chName = ch.chapterName || ch["Chapter Name"] || ch.title || ch.name || "Chapter";
      doc.text(`${index + 1}. ${chName}`, 10, y);
      y += 6;
      const about = ch.about || ch.description || ch["About"];
      if (about) {
        const aboutLines = doc.splitTextToSize(String(about), 180);
        doc.text(aboutLines, 12, y);
        y += aboutLines.length * 6 + 2;
      }
      const dur = ch.duration || ch["Duration"];
      if (dur) {
        doc.text(`Duration: ${dur}`, 12, y);
        y += 6;
      }
      if (Array.isArray(ch.videos) && ch.videos.length > 0) {
        doc.text("Videos:", 12, y);
        y += 5;
        ch.videos.slice(0, 3).forEach((v) => {
          const url = v.url || (v.videoId ? `https://www.youtube.com/watch?v=${v.videoId}` : "");
          const label = (v.title || url || "Video").slice(0, 50);
          doc.text(`  • ${label}`, 14, y);
          y += 5;
          if (url) doc.text(`    ${url}`, 14, y), (y += 5);
        });
        y += 2;
      }
      y += 2;
    });
  }

  if (Array.isArray(videos) && videos.length > 0) {
    if (y > 250) {
      doc.addPage();
      y = 10;
    }
    doc.setFontSize(13);
    doc.text("Related YouTube Videos:", 10, y);
    y += 6;
    doc.setFontSize(10);
    videos.slice(0, 10).forEach((v) => {
      if (y > 270) {
        doc.addPage();
        y = 10;
      }
      const url = v.url || (v.videoId ? `https://www.youtube.com/watch?v=${v.videoId}` : "");
      const title = (v.title || "Video").slice(0, 55);
      doc.text(`• ${title}`, 10, y);
      y += 5;
      if (url) doc.text(`  ${url}`, 10, y), (y += 5);
      y += 1;
    });
  } else if (layout.Duration || layout.Category || layout.Topic) {
    doc.setFontSize(11);
    const meta = [];
    if (layout.Duration) meta.push(`Duration: ${layout.Duration}`);
    if (layout.Category) meta.push(`Category: ${layout.Category}`);
    if (layout.Topic) meta.push(`Topic: ${layout.Topic}`);
    if (meta.length) {
      doc.text(meta.join(" | "), 10, y);
      y += 8;
    }
  }

  if (action === "download") doc.save(filename);
  else if (action === "preview") doc.output("dataurlnewwindow");
}