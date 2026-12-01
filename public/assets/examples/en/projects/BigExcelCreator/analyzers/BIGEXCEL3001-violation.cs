using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Employee
{
    [ExcelStyleFormat(-1, StylingPriority.Data)]
    public string? NetIncome { get; set; }
}
