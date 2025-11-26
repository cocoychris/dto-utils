[English](README.md)

# DTO 工具函式庫

本套件提供了一系列工具函式，旨在強化 TypeScript 應用程式中資料傳輸物件（DTO）的建立、轉換與驗證流程，尤其適用於整合 `class-transformer` 與 `class-validator` 的開發環境。

## 安裝

```bash
# 使用 npm
npm install @andrash/dto-utils

# 使用 yarn
yarn add @andrash/dto-utils

# 使用 pnpm
pnpm add @andrash/dto-utils
```

## 主要功能

### `toDto()` 函式

`toDto()` 函式能一步到位地將純 JavaScript 物件轉換為 DTO 類別的實例並完成驗證。它底層使用 `class-transformer` 的 `plainToInstance()` 進行物件轉換，再透過 `class-validator` 的 `validateSync()` 進行同步驗證。若驗證失敗，將拋出一個格式化後的錯誤訊息。

**使用範例：**

```ts
import { toDto } from "@andrash/dto-utils";
import { UserDto } from "./dtos/user.dto";

try {
  const userDto = toDto(
    UserDto,
    plainObject,
    { excludeExtraneousValues: true }, // class-transformer 的選項
    true // 啟用驗證
  );
  // 接續使用通過驗證的 userDto 實例
} catch (error) {
  console.error("驗證失敗：", error.message);
}
```

### 自訂轉換器

本套件提供一組預先定義好的轉換函式，可搭配 `class-transformer` 的 `@Transform()` 裝飾器使用。例如，`stringToArray()` 能將一個以逗號分隔的字串，輕鬆轉換為字串或數字陣列。

**使用範例：**

```ts
import { Transform } from "class-transformer";
import { stringToArray } from "@andrash/dto-utils";

class ExampleDto {
  @Expose()
  @Transform(stringToArray({ elementType: "number" }))
  numbers: number[];
}
```

### 條件驗證輔助工具

我們提供如 `isNotNull()` 和 `isNotUndefined()` 等輔助函式，專為 `class-validator` 的 `@ValidateIf()` 裝飾器設計。當 `@IsOptional()`（其會同時對 `null` 與 `undefined` 的值跳過驗證）的規則過於寬鬆時，這些輔助工具便能派上用場。舉例來說，您可以設定僅在值為 `undefined` 時進行驗證，而忽略 `null` 的情況。

**使用範例：**

```ts
import { ValidateIf, IsString } from "class-validator";
import { isNotNull } from "@andrash/dto-utils";

class ExampleDto {
  @Expose()
  @ValidateIf(isNotNull) // 僅當值不為 null 時才進行驗證
  @IsString()
  optionalString: string;
}
```

### `PlainObject<T>` 輔助型別

`PlainObject<T>` 型別能精準地表示 DTO 類別 `T` 所對應的純 JavaScript 物件結構。當您需要為一個包含方法（method）或複雜型別（如 `Map`）的 DTO 建立物件字面值（object literal）時，這個輔助型別特別有用，因為這些物件字面值無法直接被指派給原始的類別型別。

`class-transformer` 在處理物件轉換時，通常需要傳入純物件，特別是當巢狀物件需要被轉換為 `Map` 實例時。`PlainObject<T>` 能幫助您為這些來源物件提供正確的型別定義。

**使用範例：**

```ts
// DTO 類別定義
class ItemDto {
  @Expose()
  @IsNumber()
  itemId: number;

  @Expose()
  @IsNumber()
  quantity: number;
}

class UserDto {
  @Expose()
  @IsNumber()
  id: number;

  @Expose()
  @IsString()
  name: string;

  @Expose()
  @Type(() => ItemDto)
  @ValidateNested({ each: true })
  inventory: Map<string, ItemDto>;

  getItemCount(): number {
    return this.inventory.size;
  }
}

// 若直接使用物件字面值，將會引發 TypeScript 編譯錯誤，
// 因為它不符合 UserDto 的類別結構（例如：缺少方法、型別不符）。
const dto: UserDto = {
  /* ... */
};

// 使用 PlainObject<T> 則可解決此問題，它能正確地描述純物件的結構。
import { PlainObject } from "@andrash/dto-utils";

const dto: PlainObject<UserDto> = {
  id: 1,
  name: "John Doe",
  inventory: {
    banana: { itemId: 101, quantity: 10 },
    apple: { itemId: 102, quantity: 5 },
  },
}; // 編譯成功
```

## 探索更多

本套件還包含了許多其他實用的工具。歡迎深入探索原始碼及程式內的註解，以發掘所有功能。

祝您 DTO 開發愉快！

---

由 Andrash 開發
2025.11
