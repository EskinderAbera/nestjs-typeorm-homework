import { IsBoolean, IsInt, IsOptional, IsString, IsUUID, Length } from 'class-validator';

export class AdjustProductDto {
  @IsUUID()
  productId: string;

  @IsInt()
  change: number;

  @IsOptional()
  @IsUUID()
  userId?: string;

  @IsOptional()
  @IsString()
  @Length(0,255)
  reason?: string;

  @IsOptional()
  @IsBoolean()
  allowNegative?: boolean;
}
