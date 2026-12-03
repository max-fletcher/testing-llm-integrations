import { PartialType } from '@nestjs/mapped-types';
import { CreateGeminiApiDto } from './create-gemini-api.dto.js';

export class UpdateGeminiApiDto extends PartialType(CreateGeminiApiDto) {}
