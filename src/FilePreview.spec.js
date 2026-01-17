import { renderHook, cleanup } from "@testing-library/react-hooks";
import { render } from "@testing-library/react";
import React from "react";
import {
  useFilePreview,
  isImageFile,
  isPdfFile,
  canPreview,
} from "./utils/filePreview";
import { FilePreview, FilePreviewList } from "./FilePreview";

global.URL.createObjectURL = jest.fn((file) => `blob:${file.name}`);
global.URL.revokeObjectURL = jest.fn();

describe("useFilePreview", () => {
  afterEach(cleanup);

  beforeEach(() => {
    global.URL.createObjectURL.mockClear();
    global.URL.revokeObjectURL.mockClear();
  });

  it("should return null preview when no file is provided", () => {
    const { result } = renderHook(() => useFilePreview(null));
    expect(result.current.preview).toBe(null);
    expect(result.current.fileType).toBe(null);
  });

  it("should create preview URL for image files", () => {
    const file = new File(["test"], "test.jpg", { type: "image/jpeg" });
    const { result } = renderHook(() => useFilePreview(file));

    expect(result.current.preview).toBeTruthy();
    expect(result.current.fileType).toBe("image/jpeg");
    expect(result.current.preview).toMatch(/^blob:/);
  });

  it("should create preview URL for PDF files", () => {
    const file = new File(["test"], "test.pdf", { type: "application/pdf" });
    const { result } = renderHook(() => useFilePreview(file));

    expect(result.current.preview).toBeTruthy();
    expect(result.current.fileType).toBe("application/pdf");
    expect(result.current.preview).toMatch(/^blob:/);
  });

  it("should return null preview for unsupported file types", () => {
    const file = new File(["test"], "test.txt", { type: "text/plain" });
    const { result } = renderHook(() => useFilePreview(file));

    expect(result.current.preview).toBe(null);
    expect(result.current.fileType).toBe("text/plain");
  });

  it("should update preview when file changes", () => {
    const { result, rerender } = renderHook(
      ({ file }) => useFilePreview(file),
      { initialProps: { file: null } }
    );

    expect(result.current.preview).toBe(null);

    const file1 = new File(["test1"], "test1.jpg", { type: "image/jpeg" });
    rerender({ file: file1 });

    expect(result.current.preview).toBeTruthy();
    expect(result.current.fileType).toBe("image/jpeg");

    const file2 = new File(["test2"], "test2.pdf", { type: "application/pdf" });
    rerender({ file: file2 });

    expect(result.current.preview).toBeTruthy();
    expect(result.current.fileType).toBe("application/pdf");
  });

  it("should clean up preview URL on unmount", () => {
    const file = new File(["test"], "test.jpg", { type: "image/jpeg" });

    const { unmount, result } = renderHook(() => useFilePreview(file));

    expect(result.current.preview).toBeTruthy();

    unmount();

    expect(global.URL.revokeObjectURL).toHaveBeenCalled();
  });
});

describe("File type utilities", () => {
  describe("isImageFile", () => {
    it("should return true for image files", () => {
      expect(isImageFile("image/jpeg")).toBe(true);
      expect(isImageFile("image/png")).toBe(true);
      expect(isImageFile("image/gif")).toBe(true);
      expect(isImageFile("image/webp")).toBe(true);
    });

    it("should return false for non-image files", () => {
      expect(isImageFile("application/pdf")).toBe(false);
      expect(isImageFile("text/plain")).toBe(false);
      expect(isImageFile(null)).toBe(false);
      expect(isImageFile(undefined)).toBe(false);
    });
  });

  describe("isPdfFile", () => {
    it("should return true for PDF files", () => {
      expect(isPdfFile("application/pdf")).toBe(true);
    });

    it("should return false for non-PDF files", () => {
      expect(isPdfFile("image/jpeg")).toBe(false);
      expect(isPdfFile("text/plain")).toBe(false);
      expect(isPdfFile(null)).toBe(false);
      expect(isPdfFile(undefined)).toBe(false);
    });
  });

  describe("canPreview", () => {
    it("should return true for previewable files", () => {
      expect(canPreview("image/jpeg")).toBe(true);
      expect(canPreview("image/png")).toBe(true);
      expect(canPreview("application/pdf")).toBe(true);
    });

    it("should return false for non-previewable files", () => {
      expect(canPreview("text/plain")).toBe(false);
      expect(canPreview("application/zip")).toBe(false);
      expect(canPreview(null)).toBe(false);
      expect(canPreview(undefined)).toBe(false);
    });
  });
});

describe("FilePreview component", () => {
  afterEach(cleanup);

  it("should render null when no file is provided", () => {
    const { container } = render(<FilePreview file={null} />);
    expect(container.firstChild).toBe(null);
  });

  it("should render image preview for image files", () => {
    const file = new File(["test"], "test.jpg", { type: "image/jpeg" });
    const { container } = render(<FilePreview file={file} />);

    const img = container.querySelector("img");
    expect(img).toBeTruthy();
    expect(img.alt).toBe("test.jpg");
    expect(img.src).toMatch(/^blob:/);
  });

  it("should render iframe for PDF files", () => {
    const file = new File(["test"], "test.pdf", { type: "application/pdf" });
    const { container } = render(<FilePreview file={file} />);

    const iframe = container.querySelector("iframe");
    expect(iframe).toBeTruthy();
    expect(iframe.title).toBe("test.pdf");
    expect(iframe.src).toMatch(/^blob:/);
  });

  it("should render file icon for unsupported file types", () => {
    const file = new File(["test"], "test.txt", { type: "text/plain" });
    const { container } = render(<FilePreview file={file} />);

    expect(container.textContent).toContain("test.txt");
    expect(container.querySelector("img")).toBe(null);
    expect(container.querySelector("iframe")).toBe(null);
  });

  it("should display file name and size", () => {
    const content = new Array(1024).fill("a").join("");
    const file = new File([content], "test.jpg", { type: "image/jpeg" });
    const { container } = render(<FilePreview file={file} />);

    expect(container.textContent).toContain("test.jpg");
    expect(container.textContent).toContain("1 KB");
  });

  it("should apply custom styles", () => {
    const file = new File(["test"], "test.jpg", { type: "image/jpeg" });
    const customStyle = { maxHeight: "500px", borderRadius: "10px" };
    const { container } = render(
      <FilePreview file={file} style={customStyle} />
    );

    const img = container.querySelector("img");
    expect(img.style.maxHeight).toBe("500px");
    expect(img.style.borderRadius).toBe("10px");
  });
});

describe("FilePreviewList component", () => {
  afterEach(cleanup);

  it("should render empty list when no files are provided", () => {
    const { container } = render(<FilePreviewList files={[]} />);
    expect(container.firstChild).toBe(null);
  });

  it("should render multiple file previews", () => {
    const files = [
      new File(["test1"], "test1.jpg", { type: "image/jpeg" }),
      new File(["test2"], "test2.pdf", { type: "application/pdf" }),
    ];
    const { container } = render(<FilePreviewList files={files} />);

    const imgs = container.querySelectorAll("img");
    const iframes = container.querySelectorAll("iframe");

    expect(imgs.length).toBe(1);
    expect(iframes.length).toBe(1);
  });

  it("should display file count", () => {
    const files = [
      new File(["test1"], "test1.jpg", { type: "image/jpeg" }),
      new File(["test2"], "test2.jpg", { type: "image/jpeg" }),
      new File(["test3"], "test3.jpg", { type: "image/jpeg" }),
    ];
    const { container } = render(<FilePreviewList files={files} />);

    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBe(3);
  });

  it("should apply custom styles", () => {
    const files = [new File(["test"], "test.jpg", { type: "image/jpeg" })];
    const customStyle = { gap: "24px" };
    const { container } = render(
      <FilePreviewList files={files} style={customStyle} />
    );

    const list = container.firstChild;
    expect(list.style.gap).toBe("24px");
  });
});
