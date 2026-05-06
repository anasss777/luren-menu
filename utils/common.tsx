import { Category } from "@/types/category";
import { Meal } from "@/types/meal";
import { FullOrder } from "@/types/orders";
import parse from "html-react-parser";

export const convertToKebabCase = (str: string): string => {
  return str
    .trim() // Remove any leading or trailing spaces
    .toLowerCase() // Convert to lowercase
    .replace(/ /g, "-") // Replace spaces with hyphens
    .replace(/[^\w\-]+/g, ""); // Remove any non-word characters except for hyphens
};

export function getCurrentDateTime() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // Months are zero-based
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

export function prettyDate(isoString: string): string {
  const date = new Date(isoString); // Parse the ISO string into a Date object

  // Format the Date object to a string
  const pad = (num: number): string => String(num).padStart(2, "0"); // Helper function to pad single digits
  const year = date.getUTCFullYear();
  const month = pad(date.getUTCMonth() + 1); // Months are zero-indexed
  const day = pad(date.getUTCDate());

  return `${year}-${month}-${day}`;
}

export function prettyDateAndTime(isoString: string): string {
  const date = new Date(isoString); // Parse the ISO string into a Date object

  // Format the Date object to a string
  const pad = (num: number): string => String(num).padStart(2, "0"); // Helper function to pad single digits
  const year = date.getUTCFullYear();
  const month = pad(date.getUTCMonth() + 1); // Months are zero-indexed
  const day = pad(date.getUTCDate());
  const hours = pad(date.getUTCHours());
  const minutes = pad(date.getUTCMinutes());
  const seconds = pad(date.getUTCSeconds());

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

export function prettyDateAndTime2(isoString: string): string {
  const date = new Date(isoString); // Parse the ISO string into a Date object

  // Format the Date object to a string
  const pad = (num: number): string => String(num).padStart(2, "0"); // Helper function to pad single digits
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1); // Months are zero-indexed
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

export function prettyDateAndTimeAmPm(isoString: string): string {
  const date = new Date(isoString);

  const pad = (num: number): string => String(num).padStart(2, "0");

  const year = date.getUTCFullYear();
  const month = pad(date.getUTCMonth() + 1);
  const day = pad(date.getUTCDate());

  let hours = date.getUTCHours();
  const minutes = pad(date.getUTCMinutes());
  const seconds = pad(date.getUTCSeconds());

  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours === 0 ? 12 : hours; // handle midnight (0 → 12)

  return `${year}-${month}-${day} ${pad(hours)}:${minutes}:${seconds}${ampm}`;
}

export const compressImage = async (file: File): Promise<File> => {
  // Skip compression if file is already under 200KB
  const fileSizeKB = file.size / 1024;
  if (fileSizeKB <= 200) {
    return file;
  }

  const img = new Image();
  img.src = URL.createObjectURL(file);

  await new Promise((resolve) => (img.onload = resolve));

  const canvas = document.createElement("canvas");
  const maxDim = 800;
  const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);

  canvas.width = img.width * scale;
  canvas.height = img.height * scale;

  const ctx = canvas.getContext("2d");
  ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        resolve(
          new File([blob!], file.name.replace(/\.\w+$/, ".webp"), {
            type: "image/webp",
          }),
        );
      },
      "image/webp", // Use webp for better compression
      0.9,
    );
  });
};

export const slugify = (term: string) => {
  return term.toLocaleLowerCase().split(" ").join("-");
};

export const getOrderNumber = (): string => {
  // Get the current Unix timestamp in seconds
  const timestamp = Math.floor(Date.now() / 1000);

  // Convert the timestamp to base36 (0–9 + A–Z)
  const base36 = timestamp.toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 4).toUpperCase(); // 2 random chars

  // Add the prefix 'O'
  return `O${base36}${random}`;
};

export function groupByOrderNumber(orderItems: FullOrder[]) {
  const grouped: { [key: string]: FullOrder[] } = {};

  const sortedItems = orderItems.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  for (const item of sortedItems) {
    if (!grouped[item.order_number]) {
      grouped[item.order_number] = [];
    }
    grouped[item.order_number].push(item);
  }

  const groupedArray = Object.entries(grouped).map(([orderId, items]) => {
    return {
      orderId: orderId,
      orderItem: items,
    };
  });

  return groupedArray;
}

export function groupOrdersByDate(orderItems: FullOrder[]) {
  const grouped: { [key: string]: FullOrder[] } = {};

  const sortedItems = orderItems.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  for (const item of sortedItems) {
    if (!grouped[item.created_at]) {
      grouped[item.created_at] = [];
    }
    grouped[item.created_at].push(item);
  }

  const groupedArray = Object.entries(grouped).map(([date, items]) => {
    return {
      date: date,
      orderItem: items,
    };
  });

  return groupedArray;
}

export const computeItemsOrder = (items: Meal[]) => {
  return items.map((item, index) => ({
    id: item.id,
    order: index,
  }));
};

export const computeCategoriesOrder = (items: Category[]) => {
  return items.map((item, index) => ({
    id: item.id,
    order: index,
  }));
};

export const parseHTML = (html: string) => {
  return parse(
    html.replace(
      /<ol>\s*(<li[^>]+data-list="bullet"[^>]*>[\s\S]*?<\/li>)+\s*<\/ol>/g,
      (match) => {
        return match.replace(/<ol>/, "<ul>").replace(/<\/ol>/, "</ul>");
      },
    ),
  );
};

export const makeLurenFancy = (text: string) => {
  return parseHTML(
    text?.replace(
      /\bluren\b/gi, // match whole word only, case-insensitive
      `<span class="font-imperial-script text-primary text-4xl">Luren</span>`,
    ),
  );
};

export const stringToArray = (str: string) =>
  str
    ? str
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

export function capitalizeFirstLetter(str: string) {
  return str?.charAt(0)?.toUpperCase() + str?.slice(1);
}
