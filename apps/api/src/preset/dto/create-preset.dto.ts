import { IsIn, IsNotEmpty, IsNotEmptyObject, IsOptional, IsString, MaxLength } from 'class-validator';
import type { FrameStyle, EyeStyle, QrPayloadType } from '@qr-generator/types';

const PAYLOAD_TYPES: QrPayloadType[] = ['url', 'text'];
const FRAME_STYLES: FrameStyle[] = ['classic', 'rounded', 'diamond', 'minimal'];
const EYE_STYLES: EyeStyle[] = ['square', 'circle', 'rounded'];

export class CreatePresetDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsIn(PAYLOAD_TYPES)
  payloadType!: QrPayloadType;

  @IsString()
  @MaxLength(2048)
  payload!: string;

  @IsIn(FRAME_STYLES)
  frameStyle!: FrameStyle;

  @IsIn(EYE_STYLES)
  eyeStyle!: EyeStyle;

  @IsNotEmptyObject()
  palette!: Record<string, string>;

  @IsOptional()
  @IsString()
  label?: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;
}
