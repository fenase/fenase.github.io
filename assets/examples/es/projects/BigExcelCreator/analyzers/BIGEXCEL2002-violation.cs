using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Employee
{
    [ExcelConditionalFormatCellIs("RED", ConditionalFormattingOperator.Between, "10", "")]
    public double Bonus { get; set; }
}
