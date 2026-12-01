using BigExcelCreator.ClassAttributes;

public class Employee
{
    [ExcelConditionalFormatFormula("RED", "")]
    public decimal Salary { get; set; }
}
