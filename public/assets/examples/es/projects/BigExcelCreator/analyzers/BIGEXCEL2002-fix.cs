using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Employee
{
    [ExcelConditionalFormatCellIs("RED", ConditionalFormattingOperator.LessThan, "540")]
    public double? Bonus { get; set; }
}
