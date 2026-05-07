import { IsInt, IsOptional, IsString, Min } from "class-validator";

export class UpdateProductDto {
    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    price?: number;
}