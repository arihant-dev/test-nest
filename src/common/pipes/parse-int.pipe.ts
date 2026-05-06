import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseIntPipe implements PipeTransform {
  /**
   * 
   * @param value the input value of the currently being handled before it is recieved by our handler
   * @param metadata metadata of the above data
   * @returns whatever value is returned by this function will completely override the previous value
   */
  transform(value: string, metadata: ArgumentMetadata) {
    const val = parseInt(value, 10);
    if (isNaN(val)) {
      throw new BadRequestException(
        `Validation failed. "${value}" is not an integer.`
      );
    }
    return val;
  }
}
